import React, { Component, Fragment } from 'react'
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import axios from 'axios';
import AppURL from '../../api/AppURL';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Navigate } from 'react-router';

export class Cart extends Component {
    constructor() {
        super();
        this.state = {
            ProductData: [],
            isLoading: "",
            mainDiv: "d-none",
            PageRedirectStatus: false,
            confirmBtn: "Confirm Order",
            city: "",
            payment: "",
            name: "",
            address: ""
        }
    }

    componentDidMount() {
        axios.get(AppURL.CartList(this.props.user.email))
            .then(response => {
                this.setState({ ProductData: response.data, isLoading: "d-none", mainDiv: "" });
            })
            .catch(error => { })
    }


    removeItem = (id) => {
        axios.get(AppURL.RemoveCartList(id))
            .then(response => {
                if (response.data === 1) {
                    toast.success("Item Removed From Cart", { position: "top-right" });
                    this.setState({
                        ProductData: this.state.ProductData.filter(item => item.id !== id)
                    });
                }
                else {
                    toast.error("Failed to remove item from cart", { position: "top-right" });
                }
            })
            .catch(error => {
                toast.error("Failed to remove item from cart", { position: "top-right" });
            })
    }

    ItemPlus = (id, quantity, price) => {
        axios.get(AppURL.CartItemPlus(id, quantity, price))
            .then(response => {
                if (response.data && response.data.id) {
                    toast.success("Item Quantity Updated", { position: "top-right" });
                    this.setState({
                        ProductData: this.state.ProductData.map(item =>
                            item.id === id ? response.data : item
                        )
                    });
                }
                else {
                    toast.error("Failed to update item quantity", { position: "top-right" });
                }
            })
            .catch(error => {
                toast.error("Failed to update item quantity", { position: "top-right" });
            })
    }

    ItemMinus = (id, quantity, price) => {
        axios.get(AppURL.CartItemMinus(id, quantity, price))
            .then(response => {
                if (response.data && response.data.id) {
                    toast.success("Item Quantity Updated", { position: "top-right" });
                    this.setState({
                        ProductData: this.state.ProductData.map(item =>
                            item.id === id ? response.data : item
                        )
                    });
                }
                else {
                    toast.error("Quantity can't be less than 1", { position: "top-right" });
                }
            })
            .catch(error => {
                toast.error("Failed to update item quantity", { position: "top-right" });
            })
    }

    cityOnChange = (event) => {
        let city = event.target.value;
        this.setState({ city: city });
    }

    paymentMethodOnChange = (event) => {
        let payment = event.target.value;
        this.setState({ payment: payment });
    }

    nameOnChange = (event) => {
        let name = event.target.value;
        this.setState({ name: name });
    }

    addressOnChange = (event) => {
        let address = event.target.value;
        this.setState({ address: address });
    }

    confirmOnClick = () => {
        let city = this.state.city;
        let payment = this.state.payment;
        let name = this.state.name;
        let address = this.state.address;
        let email = this.props.user.email;

        if (city.length === 0 || payment.length === 0 || name.length === 0 || address.length === 0) {
            toast.error("Please fill all the fields", { position: "top-right" });
            return;
        }
        else {
            let invoice = new Date().getTime();
            let MyFormData = new FormData();
            MyFormData.append('city', city);
            MyFormData.append('payment_method', payment);
            MyFormData.append('name', name);
            MyFormData.append('delivery_address', address);
            MyFormData.append('email', email);
            MyFormData.append('invoice_no', invoice);
            MyFormData.append('delivery_charge', "00");
            this.setState({ confirmBtn: "Confirming..." });

            axios.post(AppURL.CartOrder, MyFormData)
                .then(response => {
                    if (response.data === 1) {
                        toast.success("Order placed successfully", { position: "top-right" });
                        this.setState({ PageRedirectStatus: true });
                    }
                    else {
                        toast.error("Failed to place order", { position: "top-right" });
                    }
                })
                .catch(error => {
                    toast.error("Failed to place order", { position: "top-right" });
                })
        }


    }

    PageRedirect = () => {
        if (this.state.PageRedirectStatus === true) {
            return <Navigate to="/orderlist" />
        }
    }

    render() {

        if (!localStorage.getItem('token')) {
            return <Navigate to="/login" />;
        }

        const MyList = this.state.ProductData;
        let totalPriceSum = 0;
        const Myview = MyList.map((ProductList, i) => {
            totalPriceSum += parseInt(ProductList.total_price);
            return (
                <div>
                    <Card >
                        <Card.Body>
                            <Row>
                                <Col md={3} lg={3} sm={6} xs={6}>
                                    <img className="cart-product-img" src={ProductList.image} />
                                </Col>

                                <Col md={6} lg={6} sm={6} xs={6}>
                                    <h5 className="product-name">{ProductList.product_name}</h5>
                                    <h6> Quantity = {ProductList.quantity}</h6>
                                    <p>{ProductList.size} | {ProductList.color}</p>
                                    <h6>Price = ₹{ProductList.unit_price} x {ProductList.quantity} =  ₹{ProductList.total_price}</h6>
                                </Col>

                                <Col md={3} lg={3} sm={12} xs={12}>
                                    <Button onClick={() => this.removeItem(ProductList.id)} className="btn mt-2 mx-1 btn-lg site-btn"><i className="fa fa-trash-alt"></i> </Button>
                                    <Button onClick={() => this.ItemPlus(ProductList.id, ProductList.quantity, ProductList.unit_price)} className="btn mt-2 mx-1 btn-lg site-btn"><i className="fa fa-plus"></i> </Button>
                                    <Button onClick={() => this.ItemMinus(ProductList.id, ProductList.quantity, ProductList.unit_price)} className="btn mt-2 mx-1 btn-lg site-btn"><i className="fa fa-minus"></i> </Button>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </div>

            )
        })
        return (
            <Fragment>
                <Container fluid={true}>
                    <div className="section-title text-center mb-55"><h2>Product Cart List</h2>
                    </div>
                    <Row>
                        <Col className="p-1" lg={7} md={7} sm={12} xs={12} >
                            {Myview}
                        </Col>

                        <Col className="p-1" lg={5} md={5} sm={12} xs={12} >
                            <div className="card p-2">
                                <div className="card-body">
                                    <div className="container-fluid ">
                                        <div className="row">
                                            <div className="col-md-12 p-1  col-lg-12 col-sm-12 col-12">
                                                <h5 className="Product-Name text-danger">Total Due: {totalPriceSum} ₹</h5>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-12 p-1 col-lg-12 col-sm-12 col-12">
                                                <label className="form-label">Choose City</label>
                                                <select onChange={this.cityOnChange} className="form-control">
                                                    <option value="">Choose</option>
                                                    <option value="Assam">Assam</option>
                                                    <option value="Bihar">Bihar </option>
                                                    <option value="Goa">Goa </option>
                                                    <option value="Gujarat">Gujarat </option>
                                                    <option value="Himachal Pradesh">Himachal Pradesh </option>
                                                    <option value="Punjab">Punjab  </option>
                                                </select>
                                            </div>
                                            <div className="col-md-12 p-1 col-lg-12 col-sm-12 col-12">
                                                <label className="form-label">Choose Payment Method</label>
                                                <select onChange={this.paymentMethodOnChange} className="form-control">
                                                    <option value="">Choose</option>
                                                    <option value="Cash On Delivery">Cash On Delivery</option>
                                                    <option value="Cash On Delivery">Stripe</option>
                                                </select>
                                            </div>
                                            <div className="col-md-12 p-1 col-lg-12 col-sm-12 col-12">
                                                <label className="form-label">Your Name</label>
                                                <input onChange={this.nameOnChange} className="form-control" type="text" placeholder="" />
                                            </div>

                                            <div className="col-md-12 p-1 col-lg-12 col-sm-12 col-12">
                                                <label className="form-label">Delivery Address</label>
                                                <textarea onChange={this.addressOnChange} rows={2} className="form-control" type="text" placeholder="" />
                                            </div>
                                            <div className="col-md-12 p-1 col-lg-12 col-sm-12 col-12">
                                                <button onClick={this.confirmOnClick} className="btn  site-btn">{this.state.confirmBtn}</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Col>


                    </Row>
                </Container>
                {this.PageRedirect()}
                <ToastContainer />
            </Fragment>
        )
    }
}

export default Cart

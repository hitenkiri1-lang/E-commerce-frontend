import React, { Component, Fragment } from 'react'
import { Col, Container, Row, } from 'react-bootstrap'
import ReactDOM from 'react-dom';
import { Link } from 'react-router-dom';
import Breadcrumb from 'react-bootstrap/Breadcrumb'
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css';
import SuggestedProduct from './SuggestedProduct'
import ReviewList from './ReviewList';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import AppURL from '../../api/AppURL';
import { Navigate } from 'react-router-dom';


export class ProductDetails extends Component {

    constructor() {
        super();
        this.state = {
            previewImg: "0",
            isSize: null,
            isColor: null,
            color: "",
            size: "",
            quantity: "",
            productCode: "",
            addToCart: "Add To Cart",
            addToFav: "Favourite",
            orderNow: "Order Now",
            PageRedirectStatus: false
            
        }
    }


    imageOnClick = (event) => {
        let imagesrc = event.target.getAttribute('src');
        this.setState({ previewImg: imagesrc })
    }

    addToCart = () => {
        let isSize = this.state.isSize;
        let isColor = this.state.isColor;
        let color = this.state.color;
        let size = this.state.size;
        let quantity = this.state.quantity;
        let productCode = this.props.data['productList'][0]['product_code'];
        let email = this.props.user ? this.props.user.email : null;

        if (isColor === "YES" && color.length === 0) {
            toast.error('Please Select Color', { position: 'top-right' });
        }
        else if (isSize === "YES" && size.length === 0) {
            toast.error('Please Select Size', { position: 'top-right' });
        }
        else if (quantity.length === 0) {
            toast.error('Please Select quantitiy', { position: 'top-right' });
        }
        else if (!localStorage.getItem('token')) {
            toast.warn('Please you have to Login first', { position: 'top-right' });
        }
        else {
            this.setState({ addToCart: "Adding..." })
            let MyFormData = new FormData();
            MyFormData.append("color", color);
            MyFormData.append("size", size);
            MyFormData.append("quantity", quantity);
            MyFormData.append("product_code", productCode);
            MyFormData.append("email", email);

            axios.post(AppURL.addToCart, MyFormData, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token'),
                    Accept: 'application/json',
                }
            })
                .then(response => {
                    if (response.data === 1) {
                        toast.success("Product Added Successfully", { position: 'top-right' });
                        this.setState({ addToCart: "Add To Cart" })
                        window.dispatchEvent(new Event('cartUpdated'));
                        
                    }
                    else {
                        toast.error("Your request is not done yet ! Try again..", { position: 'top-right' });
                        this.setState({ addToCart: "Add To Cart" })
                    }
                })
                .catch(error => {
                    toast.error("Your request is not done yet ! Try again..", { position: 'top-right' });
                    this.setState({ addToCart: "Add To Cart" })

                    console.log("API Error:", error);
                });
        }
    }//END addtocart method



    orderNow = () => {
        let isSize = this.state.isSize;
        let isColor = this.state.isColor;
        let color = this.state.color;
        let size = this.state.size;
        let quantity = this.state.quantity;
        let productCode = this.props.data['productList'][0]['product_code'];
        let email = this.props.user ? this.props.user.email : null;

        if (isColor === "YES" && color.length === 0) {
            toast.error('Please Select Color', { position: 'top-right' });
        }
        else if (isSize === "YES" && size.length === 0) {
            toast.error('Please Select Size', { position: 'top-right' });
        }
        else if (quantity.length === 0) {
            toast.error('Please Select quantitiy', { position: 'top-right' });
        }
        else if (!localStorage.getItem('token')) {
            toast.warn('Please you have to Login first', { position: 'top-right' });
        }
        else {
            this.setState({ orderNow: "Ordering..." })
            let MyFormData = new FormData();
            MyFormData.append("color", color);
            MyFormData.append("size", size);
            MyFormData.append("quantity", quantity);
            MyFormData.append("product_code", productCode);
            MyFormData.append("email", email);

            axios.post(AppURL.addToCart, MyFormData, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token'),
                    Accept: 'application/json',
                }
            })
                .then(response => {
                    if (response.data === 1) {
                        toast.success("Product Added Successfully", { position: 'top-right' });
                        this.setState({ orderNow: "Order Now" })
                        window.dispatchEvent(new Event('cartUpdated'));
                        this.setState({PageRedirectStatus:true})
                        
                    }
                    else {
                        toast.error("Your request is not done yet ! Try again..", { position: 'top-right' });
                        this.setState({ orderNow: "Order Now" })
                    }
                })
                .catch(error => {
                    toast.error("Your request is not done yet ! Try again..", { position: 'top-right' });
                    this.setState({ orderNow: "Order Now" })

                    console.log("API Error:", error);
                });
        }
    }//END ordernow method

    PageRedirect = () => {
        if (this.state.PageRedirectStatus === true) {
            return <Navigate to="/cart" />
        }
    }

    addToFav = () =>
    {
        this.setState({addToFav:"Adding..."})
        let productCode = this.props.data['productList'][0]['product_code'];
        if(!localStorage.getItem('token'))
        {
            toast.warn('Please you have to Login first', { position: 'top-right' });
            this.setState({ addToFav: "Favourite" });
            
        }
        else
        {
            axios.get(AppURL.Addfavourite(productCode),{
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token'),
                    Accept: 'application/json',
                }
            })
                .then(response => {
                    if (response.data === 1) {
                        toast.success("Product Added to Favrite", { position: 'top-right' });
                        this.setState({ addToFav: "Favourite" })
                        
                    }
                    else {
                        toast.error("Your request is not done yet ! Try again..", { position: 'top-right' });
                        this.setState({ addToFav: "Favourite" })
                    }
                })
                .catch(error => {
                    toast.error("Your request is not done yet ! Try again..", { position: 'top-right' });
                    this.setState({ addToFav: "Favourite" })

                    console.log("API Error:", error);
                })
        }
    }//end add to fav




    colorOnChange = (event) => {
        let color = event.target.value;
        this.setState({ color: color })
    }

    sizeOnChange = (event) => {
        let size = event.target.value;
        this.setState({ size: size })
    }

    quantityOnChange = (event) => {
        let quantity = event.target.value;
        this.setState({ quantity: quantity })
    }

   

    PriceOption(price, special_price) {
        if (special_price == "na") {
            return (<p className="product-name-on-card">Price: ₹{price}</p>);
        } else {
            return (
                <p className="product-name-on-card">Price: <strike className="text-secondary">₹{price}</strike>  ₹{special_price}</p>

            );
        }
    }

    render() {
        let ProductAllData = this.props.data;

        //PRODUCTLIST TABLE DATA
        let title = ProductAllData['productList'][0]['title'];
        let brand = ProductAllData['productList'][0]['brand'];
        let category = ProductAllData['productList'][0]['category'];
        let subcategory = ProductAllData['productList'][0]['subcategory'];
        let image = ProductAllData['productList'][0]['image'];
        let product_code = ProductAllData['productList'][0]['product_code'];
        let remark = ProductAllData['productList'][0]['remark'];
        let price = ProductAllData['productList'][0]['price'];
        let special_price = ProductAllData['productList'][0]['special_price'];
        let star = ProductAllData['productList'][0]['star'];

        if (this.state.previewImg === "0") {
            this.setState({ previewImg: image })
        }

        //PRODUCTDETAILS TABLE DATA
        let short_description = ProductAllData['productDetails'][0]['short_description'];
        let long_description = ProductAllData['productDetails'][0]['long_description'];
        let product_id = ProductAllData['productDetails'][0]['product_id'];
        let color = ProductAllData['productDetails'][0]['color'];
        let size = ProductAllData['productDetails'][0]['size'];
        let image_four = ProductAllData['productDetails'][0]['image_four'];
        let image_three = ProductAllData['productDetails'][0]['image_three'];
        let image_two = ProductAllData['productDetails'][0]['image_two'];
        let image_one = ProductAllData['productDetails'][0]['image_one'];


        var ColorDiv = "d-none";
        if (color != null) {
            let ColorArray = color.split(',');
            var ColorOption = ColorArray.map((ColorList, i) => {
                return <option value={ColorList}>{ColorList}</option>
            });
            ColorDiv = "";
        }
        else {
            ColorDiv = "d-none";
        }


        var SizeDiv = "d-none";
        if (size != null) {
            let SizeArray = size.split(',');
            var SizeOption = SizeArray.map((SizeList, i) => {
                return <option value={SizeList}>{SizeList}</option>
            });
            SizeDiv = "";
        }
        else {
            SizeDiv = "d-none";
        }


        if (this.state.isSize === null) {
            if (size != "na") {
                this.setState({ isSize: "YES" })
            }
            else {
                this.setState({ isSize: "NO" })
            }
        }

        if (this.state.isColor === null) {
            if (color != "na") {
                this.setState({ isColor: "YES" })
            }
            else {
                this.setState({ isColor: "NO" })
            }
        }

        if (this.state.productCode === null) {
            this.setState({ productCode: product_code })
        }


        return (
            <Fragment>
                <Container className="BetweenTwoSection">
                    <div className='breadbody'>
                        <Breadcrumb>
                            <Breadcrumb.Item><Link to="/">Home</Link></Breadcrumb.Item>
                            <Breadcrumb.Item><Link to={"/productcategory/" + category}>{category}</Link></Breadcrumb.Item>
                            <Breadcrumb.Item><Link to={"/productsubcategory/" + category + "/" + subcategory}>{subcategory}</Link></Breadcrumb.Item>
                            <Breadcrumb.Item><Link to={"/productdetails/" + product_id}>{title}</Link></Breadcrumb.Item>
                        </Breadcrumb>
                    </div>
                    <Row className="p-2">
                        <Col className="shadow-sm bg-white pb-3 mt-4" md={12} lg={12} sm={12} xs={12}>
                            <Row>
                                <Col className="p-3" md={6} lg={6} sm={12} xs={12}>



                                    <InnerImageZoom className="detailimage" zoomScale={1.8} zoomType="hover" src={this.state.previewImg} zoomSrc={this.state.previewImg} />

                                    <Container className="my-3">
                                        <Row>
                                            <Col className="p-0 m-0" md={3} lg={3} sm={3} xs={3}>
                                                <img onClick={this.imageOnClick} className="w-100 smallimage product-sm-img" src={image_one} />
                                            </Col>
                                            <Col className="p-0 m-0" md={3} lg={3} sm={3} xs={3}>
                                                <img onClick={this.imageOnClick} className="w-100 smallimage product-sm-img" src={image_two} />
                                            </Col>
                                            <Col className="p-0 m-0" md={3} lg={3} sm={3} xs={3}>
                                                <img onClick={this.imageOnClick} className="w-100 smallimage" src={image_three} />
                                            </Col>
                                            <Col className="p-0 m-0" md={3} lg={3} sm={3} xs={3}>
                                                <img onClick={this.imageOnClick} className="w-100 smallimage product-sm-img" src={image_four} />
                                            </Col>
                                        </Row>
                                    </Container>
                                </Col>
                                <Col className="p-3 " md={6} lg={6} sm={12} xs={12}>
                                    <h5 className="Product-Name">{title}</h5>
                                    <h6 className="section-sub-title">{short_description}</h6>


                                    <div>
                                        {this.PriceOption(price, special_price)}
                                    </div>



                                    <h6 className="mt-2">Category: <b>{category}</b></h6>
                                    <h6 className="mt-2">Sub-Category: <b>{subcategory}</b></h6>
                                    <h6 className="mt-2">Brand: <b>{brand}</b></h6>
                                    <h6 className="mt-2">Product Code: <b>{product_code}</b></h6>

                                    <div className={ColorDiv}>
                                        <h6 className="mt-2">Choose Color</h6>
                                        <select onChange={this.colorOnChange} className="form-control form-select">
                                            <option value="">Choose Color</option>
                                            {ColorOption}
                                        </select>
                                    </div>

                                    <div className="">
                                        <h6 className="mt-2">Choose Size</h6>
                                        <select onChange={this.sizeOnChange} className="form-control form-select">
                                            <option value="">Choose Size</option>
                                            {SizeOption}
                                        </select>
                                    </div>

                                    <div className="">
                                        <h6 className="mt-2">Choose Quantity</h6>
                                        <select onChange={this.quantityOnChange} className="form-control form-select">
                                            <option value="">Choose Quantity</option>
                                            <option value="1">1</option>
                                            <option value="2">2</option>
                                            <option value="3">3</option>
                                            <option value="4">4</option>
                                            <option value="5">5</option>
                                            <option value="6">6</option>
                                            <option value="7">7</option>
                                            <option value="8">8</option>
                                            <option value="9">9</option>
                                            <option value="10">10</option>
                                        </select>
                                    </div>

                                    <div className="input-group mt-3">
                                        <button onClick={this.addToCart} className="btn site-btn m-1 "> <i className="fa fa-shopping-cart"></i>{this.state.addToCart}</button>
                                        <button onClick={this.orderNow} className="btn btn-primary m-1"> <i className="fa fa-car"></i> {this.state.orderNow}</button>
                                        <button onClick={this.addToFav} className="btn btn-primary m-1"> <i className="fa fa-heart"></i>{this.state.addToFav}</button>
                                    </div>
                                </Col>
                            </Row>

                            <Row>
                                <Col className="" md={6} lg={6} sm={12} xs={12}>
                                    <h6 className="mt-2">DETAILS</h6>
                                    <p>{long_description}</p>
                                </Col>

                                <Col className="" md={6} lg={6} sm={12} xs={12}>
                                    <ReviewList code={product_code}></ReviewList>
                                </Col>
                            </Row>

                        </Col>
                    </Row>
                </Container>
                
                <SuggestedProduct subcategory={subcategory}></SuggestedProduct>
                <ToastContainer />
                {this.PageRedirect()}
            </Fragment>
        )
    }
}

export default ProductDetails

import React, { Component, Fragment } from 'react'
import axios from 'axios';
import AppURL from '../../api/AppURL';
import { Button, Card, Container } from 'react-bootstrap';
import { Row, Col } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export class OrderList extends Component {
    constructor() {
        super();
        this.state = {
            ProductData: [],
            name: "",
            rating: "",
            comment: "",
            product_name: "",
            product_code: "",
            show: false,
            ReviewModal : false
        }
    }


    componentDidMount() {
        let email = this.props.user.email;
        axios.get(AppURL.OrderListByUser(email))
            .then(response => {
                this.setState({ ProductData: response.data });
            })
            .catch(error => { })
    }

    ReviewModalOpen = (product_code, product_name) => {
        this.setState({ ReviewModal: true, product_code: product_code, product_name: product_name });
    };

    ReviewModalClose = () => {
        this.setState({ ReviewModal: false });
    };
    

    nameOnChange = (event) => {
        let name = event.target.value;
        this.setState({ name: name });
    }

    RatingOnChange = (event) => {
        let rating = event.target.value;
        this.setState({ rating: rating });
    }
    commentOnChange = (event) => {
        let comment = event.target.value;
        this.setState({ comment: comment });
    }

    PostReview = () => {
        let name = this.state.name;
        let rating = this.state.rating;
        let comment = this.state.comment;
        let product_name = this.state.product_name;
        let product_code = this.state.product_code;

        if (name.length == 0) {
            toast.error("Name is required", { position: "top-center" });
        }
        else if (rating.length == 0) {
            toast.error("Rating is required", { position: "top-center" });
        }
        else if (comment.length == 0) {
            toast.error("Comment is required", { position: "top-center" });
        }
        else if (comment.length > 50) {
            toast.error("Comment must be less than 50 characters", { position: "top-center" });
        }
        else{
            let MyFormData = new FormData();
            MyFormData.append('product_code', product_code);
            MyFormData.append('product_name', product_name);
            MyFormData.append('reviewer_name', name);
            MyFormData.append('reviewer_photo',"");
            MyFormData.append('reviewer_rating', rating);
            MyFormData.append('reviewer_comments', comment);

            axios.post(AppURL.PostReview, MyFormData)
                .then(response => {
                    if (response.data == 1) {
                        toast.success("Review posted successfully", { position: "top-right" });
                        this.ReviewModalClose();
                    }else
                    {
                        toast.error("Failed to post review", { position: "top-right" });
                    }
                })
                .catch(error => {
                    toast.error("Failed to post review", { position: "top-right" });
                });

        }
    }

    render() {
        const MyList = this.state.ProductData;
        const Myview = MyList.map((ProductList, i) => {
            return <div>
                <Col md={6} lg={6} sm={6} xs={6}>
                    <h5 className="product-name">{ProductList.product_name}</h5>
                    <h6> Quantity = {ProductList.quantity}</h6>
                    <p>{ProductList.size} | {ProductList.color}</p>
                    <h6>Price = ₹{ProductList.unit_price} x {ProductList.quantity} =  ₹{ProductList.total_price}</h6>
                    <h6>Status: {ProductList.order_status}</h6>
                </Col>
                <Button onClick={this.ReviewModalOpen.bind(this, ProductList.product_code, ProductList.product_name)} className="btn btn-danger">Post Review</Button>
                <hr />
            </div>
        })

        return (
            <Fragment>
                <Container>
                    <div className="section-title text-center mb-55"><h2>Order History by ({this.props.user.name})</h2>
                        <p>Check your order list</p>
                    </div>
                    <Card>
                        <Card.Body>
                            <Row>
                                {Myview}
                            </Row>
                        </Card.Body>
                    </Card>

                </Container>
                <Modal show={this.state.ReviewModal} onHide={this.ReviewModalClose}>
                    <Modal.Header closeButton>
                        <h6><i className="fa fa-bell"></i> Post Your Review</h6>
                    </Modal.Header>
                    <Modal.Body>

                        <div className="col-md-12 p-1 col-lg-12 col-sm-12 col-12">
                                                <label className="form-label">Your Name</label>
                                                <input onChange={this.nameOnChange} className="form-control" type="text" placeholder="" />
                                            </div>

                                            <div className="col-md-12 p-1 col-lg-12 col-sm-12 col-12">
                                                <label className="form-label">Select product rating</label>
                                                <select onChange={this.RatingOnChange} className="form-control">
                                                    <option value="">Choose</option>
                                                    <option value="1">1</option>
                                                    <option value="2">2</option>
                                                    <option value="3">3</option>
                                                    <option value="4">4</option>
                                                    <option value="5">5</option>
                                                </select>
                                            </div>

                                             <div className="col-md-12 p-1 col-lg-12 col-sm-12 col-12">
                                                <label className="form-label">Your Review</label>
                                                <textarea rows="2" onChange={this.commentOnChange} className="form-control" type="text" placeholder="Write your review here..." />
                                            </div>

                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={this.ReviewModalClose}>
                            Close
                        </Button>

                        <Button variant="secondary" onClick={this.PostReview}>
                            Submit Review
                        </Button>
                    </Modal.Footer>
                </Modal>
                <ToastContainer></ToastContainer>
            </Fragment>
        )
    }
}


export default OrderList

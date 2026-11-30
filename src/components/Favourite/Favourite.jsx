import React, { Component, Fragment } from 'react'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { Link, Navigate } from 'react-router-dom'
import axios from 'axios';
import AppURL from '../../api/AppURL';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export class Favourite extends Component {

    constructor() {
        super();
        this.state = {
            ProductData: [],
            isLoading: "",
            mainDiv: "d-none",
            
        }
    }

    componentDidMount() {
        window.scroll(0,0)
        axios.get(AppURL.FavouriteList(this.props.user.email))
            .then(response => {
                this.setState({ ProductData: response.data, isLoading: "d-none", mainDiv: "" });
            })
            .catch(error => { })
    }

    removeItem =(event) =>{
        let product_code = event.target.getAttribute('data-code');
        let email = this.props.user.email;

        axios.get(AppURL.FavouriteRemove(product_code,email))
            .then(response => {
                toast.success("Product item removed",{ position: 'top-right' })
                this.setState({
                ProductData: this.state.ProductData.filter(item => item.product_code !== product_code)
            })
            })
            .catch(error => { 
                toast.error("Something wrong..!!try again!",{ position: 'top-right' })
            })

    }//end remove item

    

    render() {

        if(! localStorage.getItem('token'))
    {
      return <Navigate to="/login" />;
    }

        const FavList = this.state.ProductData;
        const myview = FavList.map((ProductList, i) => {
            return (
                <Col className='p-0' xl={3} lg={3} md={3} sm={6} xs={6}>
                    <Card className='image-box card'>
                        <img className='center w-75' src={ProductList.image} />
                        <Card.Body>
                            <p className='product-name-on-card'>{ProductList.product_name}</p>
                            <Button onClick={this.removeItem} data-code={ProductList.product_code} className='btn btn-sm'><i className="fas fa-trash-alt"></i> Remove</Button>
                        </Card.Body>
                    </Card>
                </Col>
            )
        });
        return (
            <Fragment>
                <Container className='text-center' fluid={true}>
                    <div className='section-title text-center mb-55'><h2>My Favourites</h2>
                        <p>Some of our featured products...</p>
                    </div>
                    <Row>
                        {myview}
                    </Row>
                </Container>
                <ToastContainer></ToastContainer>
                
            </Fragment>
        )
    }
}

export default Favourite

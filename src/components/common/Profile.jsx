import React, { Component, Fragment } from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import { Navigate } from 'react-router-dom'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Hiten from '../../assets/images/IMAGE.jpg';
import ListGroupItem from 'react-bootstrap/ListGroupItem';
import { Link } from 'react-router-dom';

class Profile extends Component {
  render() {
    let name;
    let email;
    if (this.props.user) {
      name = this.props.user.name;
      email = this.props.user.email;
    }

    if (!localStorage.getItem('token')) {
      return <Navigate to="/login" />;
    }

    return (
      <Fragment>
        <div className='text-center section-title mb-55'>
          <h2>User Profile</h2>
        </div>
        <Container>
          <Row>
            <Col lg={4} md={4} sm={12} xs={12}>
              <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={Hiten}  className='userprofile'/>
              
                <ListGroup className="list-group-flush">
                  <ListGroup.Item><Link className='text-link' to="/orderlist"><p className='product-name-on-card'>Order List</p></Link></ListGroup.Item>
                  <ListGroup.Item><Link className='text-link' to="/order-history"><p className='product-name-on-card'>Order History</p></Link></ListGroup.Item>
                  <ListGroup.Item><Link className='text-link' to="/settings"><p className='product-name-on-card'>Settings</p></Link></ListGroup.Item>
                </ListGroup>
      
              </Card>
            </Col>
            <Col lg={8} md={8} sm={12} xs={12}>
              <ul className='list-group'>
                <li className='list-group-item'>Name: {name}</li>
                <li className='list-group-item'>Email: {email}</li>
              </ul>
            </Col>

          </Row>
        </Container>


      </Fragment>
    )
  }
}

export default Profile

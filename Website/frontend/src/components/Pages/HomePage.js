import React, { Component } from 'react';
import {Container, Row, Col } from 'react-bootstrap';
import banniere from "../../img/banniere.jpg"



class HomePage extends Component 
{

  render()
  {
    return (
        <Container>
            <Row className="justify-content-md-center">
                <Col className="mt-2" md="6" >
                    <img src={banniere} />
                    <p>
                         Bienvenue sur le site de prise de rendez-vous 
                    </p>
                </Col>
            </Row>
        </Container>
    );
  }
}

export default HomePage;
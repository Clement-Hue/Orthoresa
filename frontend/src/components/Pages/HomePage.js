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
                    <p>
                         Bienvenue sur Orthoresa ! 
                          Plateforme en ligne pour prendre rendez-vous avec votre orthophoniste.
                          Connectez-vous pour prendre rendez-vous !
                    </p>
                <img src={banniere} alt="Orthoresa" />
                </Col>
            </Row>
        </Container>
    );
  }
}

export default HomePage;
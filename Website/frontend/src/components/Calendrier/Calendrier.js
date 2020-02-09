import React, { Component } from 'react';
import {Container,Col,Row,Button,Form } from 'react-bootstrap';
import Calendar from 'react-calendar'



class Calendrier extends Component 
{

  render()
  {
    return (
        <>
            <Container>
                <Row className="justify-content-md-center">
                    <Col md="4">
                        <Calendar/>
                    </Col>
                </Row>
            </Container>
        </>
    );
  }
}

export default Calendrier;

import React, { Component } from 'react';
import {Button,Modal,Form } from 'react-bootstrap';



var now = new Date();


export default class ReactAgendaCtrl extends Component {
    render(){
        return(
            <>
            <Modal.Header closeButton>
            <Modal.Title> Connexion</Modal.Title>
          </Modal.Header>
          <Modal.Body>
  
            <Form>
              <Form.Group controlId="emailID">
                <Form.Label> Adresse mail</Form.Label>
                <Form.Control type="email" placeholder="Enter email" />
              </Form.Group>
              <Form.Group controlId="passwordID">
                <Form.Label>Mot de passe</Form.Label>
                <Form.Control type="password" placeholder="Entrez votre mot de passe" />
              </Form.Group>
            </Form>
  
          </Modal.Body>
          <Modal.Footer>
            <Button variant="link" onClick={this.handleClose}>
             S'enregistrer 
            </Button>
            <Button variant="secondary" onClick={this.handleClose}>
             Fermer 
            </Button>
            <Button variant="primary" onClick={this.handleClose}>
             Connexion 
            </Button>
          </Modal.Footer>
          </>
        )
    }

}
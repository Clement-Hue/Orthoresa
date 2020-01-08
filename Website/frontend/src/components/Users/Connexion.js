import React, { Component } from 'react';
import {Button,Modal } from 'react-bootstrap';
import ReactDOM from "react-dom";



class Connexion extends Component 
{
    constructor()
    {
        super()
        this.state = {
            show:false
        }
    }
    handleClose = () => this.setState({show:false});
    handleShow = () => this.setState({show:true});

    ConnexionButton()
    {
        return (
        <Button variant="primary" onClick={this.handleShow}>
            Connexion
        </Button> 
        )
    }

  render()
  {
    const {show} = this.state
    return (
        <>
        {this.ConnexionButton()}
      <Modal show={show} onHide={this.handleClose} animation={false}>
        <Modal.Header closeButton>
          <Modal.Title> Connexion</Modal.Title>
        </Modal.Header>
        <Modal.Body>Woohoo, you're reading this text in a modal!</Modal.Body>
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
      </Modal>
      </>
    );
  }
}

export default Connexion;

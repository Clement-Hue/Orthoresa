import React, { Component } from 'react';
import {Button,Modal,Form,Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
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
    let error = null;
    if (this.props.error) {
        <div className="alert alert-danger" role="alert" >{this.props.error}</div>
    }
    return (
        <>
        {this.ConnexionButton()}
      <Modal show={show} onHide={this.handleClose} animation={true}>
        <Modal.Header closeButton>
          <Modal.Title> Connexion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            {error}
          <Form>
            <Form.Group controlId="emailID">
              <Form.Label> Adresse mail</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>
            <Form.Group controlId="passwordID">
              <Form.Label>Mot de passe</Form.Label>
              <Form.Control type="password" placeholder="Entrez votre mot de passe" />
              <Form.Text className='text-muted'>
                Mot de passe oublié ? <Link to=''> cliquez ici </Link> 
              </Form.Text>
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
          { this.props.loading ? 
          <Button variant="primary" disabled>
            <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
                />
                Chargement...
            </Button>

            : 

          <Button variant="primary" onClick={this.handleClose}>
           Connexion 
          </Button>
        }
        </Modal.Footer>
      </Modal>
      </>
    );
  }
}

export default Connexion;

import React, { Component } from 'react';
import {Button,Modal,Form} from 'react-bootstrap';


class ResetPassword extends Component{
    constructor(){
        super()
    }

    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */
    handleInputChange = (e) =>{
        e.preventDefault()
        this.setState({
            [e.target.name] : e.target.value
        })
    }


    render(){
        return(
            <>
            <Modal.Header closeButton> 
                <Modal.Title>Récupération de mot de passe</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <Form> 
            <Form.Group controlId="emailID">
                    <Form.Label> Adresse mail</Form.Label>
                    <Form.Control type="email" name='email' placeholder="Entrez votre adresse mail" onChange={this.handleInputChange} />
                </Form.Group>
            </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button>
                    Enregistrer 
                </Button>
            </Modal.Footer>
            </>
        )
    }
} 

export default ResetPassword
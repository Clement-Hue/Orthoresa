import React, { Component } from 'react';
import {Button,Modal } from 'react-bootstrap';


class ResetPassword extends Component{
    constructor(){
        super()
    }

    render(){
        return(
            <>
            <Modal.Header closeButton> 
                <Modal.Title>Récupération de mot de passe</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                Entrez votre nouveau mot de passe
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
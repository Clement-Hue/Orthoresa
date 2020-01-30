import React, { Component } from 'react';
import {Button,Modal,Form} from 'react-bootstrap';
import axios from "axios";

class ResetPassword extends Component{
    constructor(){
        super()
        this.state = {
            email: "",
        }
    }


    resetPassword (data) {
        axios.post("/api/user/password/reset_password/",data)
            .then(response => {
                console.log(response)
            })
            .catch(error => {
                console.log(error.response)
            })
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

    handleResetPassword = (e) => {
        e.preventDefault()
        let data = {email:this.state.email}
        this.resetPassword(data)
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
                    <Form.Label> Veuillez saisir votre adresse mail</Form.Label>
                    <Form.Control type="email" name='email' placeholder="Entrez votre adresse mail" onChange={this.handleInputChange} />
                </Form.Group>
            </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button onClick={this.handleResetPassword}>
                    Envoyer 
                </Button>
            </Modal.Footer>
            </>
        )
    }
} 

export default ResetPassword
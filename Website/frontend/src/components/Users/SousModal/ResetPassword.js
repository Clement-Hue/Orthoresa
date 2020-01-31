import React, { Component } from 'react';
import {Button,Modal,Form} from 'react-bootstrap';
import axios from "axios";

class ResetPassword extends Component{
    constructor(){
        super()
        this.state = {
            email: "",
            errors: [],
            success:false
        }
    }


    resetPassword (data) {
        axios.post("/api/user/password/reset_password/",data)
            .then(response => {
                this.setState({
                    success:true
                })
                console.log(response)
            })
            .catch(error => {
                let errors = []
                if (error.response.status == 404){
                    errors.push("Adresse mail non trouvé")
                }
                else{
                    errors.push("Une erreur inconnue est survenue")
                }
                this.setState({
                    errors,
                })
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

    /**
     * Message affiché quand le mail existe
     */
    successMessage = () => (
        <div>
          Un email a été envoyé à votre adresse mail pour rénitialiser votre mot de passe 
        </div>
    )

    handleResetPassword = (e) => {
        e.preventDefault()
        let errors = []
        let data = {email:this.state.email}
        if (this.state.email == ""){
            errors.push("Veuillez saisir une adresse mail")
        }
        if (errors.length >0){
            this.setState({
                errors,
            })
            return
        }
        this.resetPassword(data)
    }


    render(){
        const {errors} = this.state
        const {success} = this.state
        return(
            <>
            <Modal.Header closeButton> 
                <Modal.Title>Récupération de mot de passe</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {success ? <this.successMessage/> :
            <Form> 
            {errors.map(error => (
                <div className="alert alert-danger" role="alert" key={error}>{error}</div>
                ))}
            <Form.Group controlId="emailID">
                    <Form.Label> Veuillez saisir votre adresse mail</Form.Label>
                    <Form.Control className={errors.length ?'is-invalid':""}  type="email" name='email' placeholder="Entrez votre adresse mail" onChange={this.handleInputChange} />
                </Form.Group>
            </Form>
             }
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
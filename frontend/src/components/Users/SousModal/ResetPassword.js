import React, { Component } from 'react';
import {Button,Modal,Form,Spinner} from 'react-bootstrap';
import axios from "axios";

class ResetPassword extends Component{
    constructor(){
        super()
        this.state = {
            email: "",
            errors: [],
            item: "form",
        }
    }


    /**
     * Envoie l'adresse mail au serveur
     * Affiche message d'erreur si l'adresse mail est non trouvé ou autre problème
     * Affiche le message de succé si tout c'est bien passé 
     * @param {*} data: adresse mail a envoyé au serveur
     */
    resetPassword (data) {
        this.setState({item:"loading"});
        axios.post("/auth/initiate_reset_password/",data)
            .then(response => {
                this.setState({
                    item:"successMessage"
                });
            })
            .catch(error => {
                let errors = []
                if (error.response.status == 404){
                    errors.push("Adresse mail non trouvé");
                }
                else if (error.response.data.email !== undefined) {
                    errors.push(error.response.data.email);
                }
                this.setState({
                    errors,
                    item:"form"
                });
                console.log(error);
            })
    }

    /**
     * Vérifie le formulaire de reset password.
     * Emet une erreur si le champ est envoyé vide
     */
    handleResetPassword = (e) => {
        e.preventDefault();
        let errors = [];
        let data = {email:this.state.email};
        if (this.state.email == ""){
            errors.push("Veuillez saisir une adresse mail");
        }
        if (errors.length >0){
            this.setState({
                errors,
            });
            return
        }
        this.resetPassword(data);
    }



    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */
    handleInputChange = (e) =>{
        e.preventDefault();
        this.setState({
            [e.target.name] : e.target.value
        });
    }

    /**
     * Permet de switch l'affichage: 
     * Affiche le formulaire par défault
     * Spinner de loading lors de la requéte au serveur
     * Message de succé si l'adresse mail a été trouvé
     * @param item: item à afficher
     */
    switchAffichage = ({item}) => (
        <>
        {
            {
            form: <this.resetPasswordForm/>,
            successMessage:  <this.successMessage/>,
            loading: <Modal.Body className="d-flex py-5 justify-content-center"><Spinner animation="border"/>,</Modal.Body>
            }[item]
        }
        </>
    )

    /**
     * Message affiché si l'adresse mail existe et qu'aucun problème n'est survenue
     */
    successMessage = () => (
        <Modal.Body>
          Un email a été envoyé à votre adresse mail pour rénitialiser votre mot de passe 
        </Modal.Body>
    )

    /**
     * Formulaire pour rénitialiser le mot de passe. 
     * Demande l'adresse mail de l'utilisateur.
     */
    resetPasswordForm = () => {
        const {errors} = this.state
        const {email} = this.state
        return (
            <>
            <Modal.Body>
                <Form> 
                    {errors.map(error => (
                        <div className="alert alert-danger" role="alert" key={error}>{error}</div>
                    ))}
                    <Form.Group controlId="emailID">
                        <Form.Label> Veuillez saisir votre adresse mail</Form.Label>
                        <Form.Control className={errors.length ?'is-invalid':""}  defaultValue={email} type="email" name='email' placeholder="Entrez votre adresse mail" onChange={this.handleInputChange} />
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

    componentDidMount(){
        this.props.hidenTab()
    }

    render(){
        const {item} = this.state
        return(
            <>
            <Modal.Header closeButton> 
                <Modal.Title>Récupération de mot de passe</Modal.Title>
            </Modal.Header>
            <this.switchAffichage item={item}/>
            </>
        )
    }
} 

export default ResetPassword
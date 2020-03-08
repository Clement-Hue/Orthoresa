import React, { Component } from 'react';
import {Button,Modal,Form,Spinner } from 'react-bootstrap';
import { withRouter } from 'react-router-dom';
import {connect} from 'react-redux';
import * as actions from "../../store/actions/auth"
import routes from "../../Routes";

class Connexion extends Component 
{
    constructor()
    {
        super()
        this.state = {
            eamil: '',
            password: '',
            errors : []
        }
    }

    /**
     * Vérifie le formulaire de authLogin et envoie à la Base de donnée pour se connecté
     * @param  {} e
     */
    handleSubmit = (e) => {
        let errors = []
        this.props.authLogin(this.state.email,this.state.password)
        .then(response => {
            if (response.data.is_ortho)
                this.props.history.push(routes.Ortho_panel.agenda)
            else
                this.props.history.push(routes.rendezVous)
        })
        .catch(error => {
            console.log(error.response)
            const {data} = error.response
            if (data.detail !== undefined)
                errors.push("L'adresse mail ou le mot de passe est incorrect")
            else
                errors.push("Votre compte a été bloqué suite à un trop grand nombre de tentatives. Réessayez dans 15 minutes")
            this.setState({
                errors,
            })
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



  render()
  {
    const {errors} = this.state
    return (
        <>
            <Modal.Header closeButton>
                <Modal.Title> Connexion</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <Form>
                {errors.map(error => (
                    <div className="alert alert-danger" role="alert" key={error}>{error}</div>
                ))}

                <Form.Group controlId="emailID">
                    <Form.Label> Adresse mail</Form.Label>
                    <Form.Control className={errors.length ?'is-invalid':""}  type="email" name='email' placeholder="Entrez votre adresse mail" onChange={this.handleInputChange} />
                </Form.Group>
                <Form.Group controlId="passwordID">
                    <Form.Label>Mot de passe</Form.Label>
                    <Form.Control className={errors.length ?'is-invalid':""} type="password" name='password' placeholder="Entrez votre mot de passe" onChange={this.handleInputChange}/>
                <Form.Text className='text-muted'>
                    Mot de passe oublié ?<Button size='sm' variant='link' onClick={() => this.props.showModal('resetPassword')}>cliquez ici</Button>
                </Form.Text>
                </Form.Group>
            </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="link" onClick={() => this.props.showModal('inscription')}>
                S'enregistrer 
                </Button>
            { this.props.loading ? (
            <Button variant="primary" disabled>
                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                    Chargement...
                </Button>
            ):(
                <Button variant="primary" onClick={this.handleSubmit}>
                Connexion 
                </Button>
            )}
            </Modal.Footer>
        </>
    );
  }
}


const mapStateToProps = state => {
    return {
        isAuthenticated : state.isAuthenticated, 
        loading: state.loading,
        error: state.error
    }
  }
  
const mapDispatchToProps = dispatch => {
    return {
        authLogin: (email,password) => dispatch(actions.authLogin(email,password)) 
    }
}


export default withRouter(connect(mapStateToProps,mapDispatchToProps)(Connexion));

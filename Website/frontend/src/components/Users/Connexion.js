import React, { Component } from 'react';
import {Button,Modal,Form,Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {connect} from 'react-redux'
import * as actions from "../store/actions/auth"
import Inscription from "./Inscription";

class Connexion extends Component 
{
    constructor()
    {
        super()
        this.state = {
            eamil: '',
            password: '',
            show:false,
            showInscription: false
        }
    }

    /**
     * Permet de basculer sur le modal d'inscription
     */
    handleInscription = () => {
        this.setState({
            showInscription: true
        })
    }

    /**
     * Vérifie le formulaire de connexion et envoie à la Base de donnée pour se connecté
     * @param  {} e
     */
    handleSubmit = (e) => {
        this.props.connexion(this.state.email,this.state.password)
        if (!this.props.loading){
            this.handleClose()
        }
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


    handleClose = () => this.setState({show:false});
    handleShow = () => this.setState({showInscription:false,show:true});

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
    const {showInscription} = this.state
    return (
        <>
        {this.ConnexionButton()}
        <Modal show={show} onHide={this.handleClose} animation={true}>
        {(showInscription) ? <Inscription handleClose= {this.handleClose}/> : 
        <>
            <Modal.Header closeButton>
            <Modal.Title> Connexion</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <Form>
                <Form.Group controlId="emailID">
                <Form.Label> Adresse mail</Form.Label>
                <Form.Control type="email" name='email' placeholder="Enter email" onChange={this.handleInputChange} />
                </Form.Group>
                <Form.Group controlId="passwordID">
                <Form.Label>Mot de passe</Form.Label>
                <Form.Control type="password" name='password' placeholder="Entrez votre mot de passe" onChange={this.handleInputChange}/>
                <Form.Text className='text-muted'>
                    Mot de passe oublié ? <Link to=''> cliquez ici </Link> 
                </Form.Text>
                </Form.Group>
            </Form>
            

            </Modal.Body>
            <Modal.Footer>
            <Button variant="link" onClick={this.handleInscription}>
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
                <Button variant="primary" onClick={this.handleSubmit}>
                Connexion 
                </Button>
                }
            </Modal.Footer>
      </>
    }
        </Modal>
        </>
    );
  }
}

const mapStateToProps = state => {
    return {
        loading: state.loading,
        error: state.error
    }
  }
  
const mapDispatchToProps = dispatch => {
    return {
        connexion: (email,password) => dispatch(actions.authLogin(email,password)) 
    }
}


export default connect(mapStateToProps,mapDispatchToProps)(Connexion);

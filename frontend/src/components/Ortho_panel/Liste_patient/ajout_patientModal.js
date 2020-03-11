import React, { Component } from 'react';
import {Modal,Form, Alert, Row,Spinner } from 'react-bootstrap';
import { withStyles } from "@material-ui/core/styles";
import {CircularProgress,Fab,Button} from "@material-ui/core"
import {PersonAdd} from "@material-ui/icons"
import axiosAuth from "../../Axios"


const styles = theme => ({
    iconAdd: {
        backgroundColor: "#77b300",
        "&:hover":{
            backgroundColor: "#99e600",
        }
    },
    valideButton: {
        backgroundColor: "#cc7000",
        borderRadius:15,
        "&:disabled": {
            backgroundColor: "#FF8C00"
        },
        "&:hover":{
            backgroundColor: "#ffa333"
        }
    }
})


class AjoutPatientModal extends Component {
    constructor(props){
        super(props)
        this.state = {
            show: false,
            loading: false,
            errors: [],
            errorIndicator : {email:false,nom:false,prenom:false},
            email: '',
            nom: '',
            prenom: '',
            numero_tel:''
        }
    }

/**
 * Ajout un patietn dans la Base de donnée avec un mot de passe généré ou émet
 *  un erreur en cas d'adresse mail déjà utilisé
 * @param {*} nom: nom de l'utilisateur
 * @param {*} prenom: prénom de l'utilisateur 
 * @param {*} email: email de l'utilisateur 
 * @param {*} numero_tel numéro de téléphone de l'utilisateur (facultatif) 
 */
ajout_patient (data) {
    this.setState({loading:true})
    axiosAuth.post("/ortho/patient/create/",data) 
        .then(response => {
            let new_patient = {...response.data, details: {rdv_duration: "00:30:00"}}
            this.props.ajout_patient(new_patient)
            this.handleClose()
            this.setState({
                loading:false
            })
        })
        .catch(error => {
            let errors = []
            let errorIndicator= {}
            if (error.response.data.email !== undefined){
                errorIndicator.email = true
                errors.push("Cette adresse mail existe déjà")
            }
            if (error.response.data.numero_tel !== undefined){
                errorIndicator.numero_tel = true
                errors.push("Le numéro de téléphone est incorrect")
            }
            this.setState({
                errorIndicator,
                errors,
                loading:false
            })
        })
    }


    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si tous les champs obligatoires
     * sont remplis et créer les data a envoyé
     */
    handleSubmit = (e) => {
        e.preventDefault()
        let errors = []
        let errorIndicator = {password:false};
        ["email","nom","prenom"].forEach(field => {
            if (this.state[field] == ''){
                errorIndicator[field] = true
                if (!errors.includes("Veuillez remplir tous les champs obligatoires"))
                    errors.push("Veuillez remplir tous les champs obligatoires")
            }
        })
        if (errors.length > 0){
            this.setState({
                errorIndicator,
                errors,
            })
            return
        }
        let data = {
            nom: this.state.nom,
            prenom: this.state.prenom,
            email: this.state.email,
            numero_tel: this.state.numero_tel,
            }
        this.ajout_patient(data)
        }

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     * @param  {} e 
     */
    handleInputChange = (e) =>{
        e.preventDefault()
        this.setState({
            [e.target.name] : e.target.value
        })
    }

    handleOpen= () => {this.setState({show:true})}
    handleClose = () => {this.setState({show:false})}

    render(){
        const {errors} = this.state
        const {errorIndicator} = this.state
        const {classes} = this.props
        return (
            <>
            <Fab variant="extended" className={classes.iconAdd} onClick={this.handleOpen} aria-label="add-patient">
                <PersonAdd />
            </Fab>
            <Modal show={this.state.show} onHide={this.handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Ajouter un patient</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                <Form>
                {errors.map(error => (
                    <Alert variant="danger" key={error}>{error}</Alert>
                ))}
                <Form.Group  controlId="nomID" >
                    <Form.Label> Nom</Form.Label>
                    <Form.Control className={(errorIndicator.nom) ?'is-invalid':""}   type="text" name='nom' placeholder="Entrez votre nom" onChange={this.handleInputChange} />
                </Form.Group>
                <Form.Group controlId="nomID">
                    <Form.Label> Prénom</Form.Label>
                    <Form.Control className={(errorIndicator.prenom) ?'is-invalid':""} type="text" name='prenom' placeholder="Entrez votre prénom" onChange={this.handleInputChange} />
                </Form.Group>
                <Form.Group controlId="emailID">
                    <Form.Label> Adresse mail</Form.Label>
                    <Form.Control className={(errorIndicator.email) ?'is-invalid':""}  type="email" name='email' placeholder="Entrez votre adresse mail" onChange={this.handleInputChange} />
                </Form.Group>
                <Form.Group controlId="emailID">
                    <Form.Label> Numéro de téléphone (Optionnel)</Form.Label>
                    <Form.Control className={(errorIndicator.numero_tel) ?'is-invalid':""}  type="text" name='numero_tel' placeholder="Entrez votre numéro de téléphone" onChange={this.handleInputChange} />
                </Form.Group>
            </Form>

                </Modal.Body>
                <Modal.Footer>
                    <Row>
                    <div className='col text-muted'>Un email sera envoyé au patient</div>
                    { this.state.loading ? (
                        <Button className={classes.valideButton} variant="contained" disabled>
                            <CircularProgress size={24}/>
                            Ajout en cours...
                        </Button>
                    ):(
                    <Button className={classes.valideButton} variant="contained" onClick={this.handleSubmit}>Ajouter</Button>
                    )}
                    </Row>
                </Modal.Footer>
          </Modal>
          </>
        )
    }
}

export default withStyles(styles)(AjoutPatientModal)
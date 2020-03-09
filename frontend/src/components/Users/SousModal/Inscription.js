import React, { Component } from 'react';
import {Modal,Form } from 'react-bootstrap';
import axios from 'axios'
import { withStyles } from "@material-ui/core/styles";
import { DialogContent,DialogActions,DialogContentText,
    DialogTitle, FormControl,InputLabel, Input,InputAdornment,
    Button, CircularProgress, Link} from "@material-ui/core"

const styles = theme => ({

})


class Inscription extends Component
{
    constructor()
    {
        super()
        this.state = {
            email: '',
            password: '',
            password_confirm: '',
            nom: '',
            prenom: '',
            numero_tel:'',
            errors: [],
            errorIndicator : {password:false,email:false,nom:false,prenom:false},
            inscription_reussi: false,
            orthoIsncription : false,
            liste_ortho: [],
            ortho:0
        }
    }

/**
 * Inscrit l'utilistaeur dans la Base de donnée ou émet un erreur en cas
 * d'adresse mail déjà utilisé, ou mot de passe trop faible
 * @param {*} nom: nom de l'utilisateur
 * @param {*} prenom: prénom de l'utilisateur 
 * @param {*} email: email de l'utilisateur 
 * @param {*} numero_tel numéro de téléphone de l'utilisateur (facultatif) 
 * @param {*} password: mot de passe de l'utilisateur 
 */
inscription  (data) {
    let errors = []
    let url = "/auth/registration/"
    if (this.state.orthoIsncription){
        url = "/auth/registration/ortho/"
        delete data.ortho
    }
    axios.post(url,data) 
    .then(response => {
        this.setState({
            inscription_reussi:true,
        })
    })
    .catch(error => {
        let errorIndicator= {email:false,password:false}
        if (error.response.data.email !== undefined){
            errorIndicator.email = true
            errors.push("Cette adresse mail existe déjà")
        }
        if (error.response.data.password !== undefined){
            errorIndicator.password = true
            errors.push(error.response.data.password[0]) // Renvoie le message d'erreur du serveur
        }
        if (error.response.data.numero_tel !== undefined){
            errorIndicator.numero_tel = true
            errors.push("Le numéro de téléphone est incorrect")
        }
        this.setState({
            errorIndicator,
            errors,
        })
        console.log(error.response)
    })
}

/**
 * Charge la liste des orthophonistes disponible que le patient
 * doit choisir lors de l'inscription. 
 * Par défault le premier de la liste affiché est selectionné (affecté au state ortho)
 */
load_ortho() {
    axios.get('/auth/liste_ortho/')
        .then(response => {
            const liste_ortho = response.data
            this.setState({
                liste_ortho: liste_ortho,
                ortho: liste_ortho[0].id
            })
        }).catch(error => console.log(error))
}

    /**
     * Message affiché quand l'utilisateur a réussi son inscription
     */
    successMessage = () => {
        const {orthoIsncription} = this.state
        return (
            <>
            <Modal.Header closeButton>
                <Modal.Title> Inscription réussie</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                Un email vous sera envoyé lorsque {orthoIsncription ? "l'administrateur" : "votre orthophoniste " } aura validé votre inscription
            </Modal.Body>
            <Modal.Footer>
                <Button variant="primary" onClick={this.props.handleClose}>
                    Fermer
                </Button>
            </Modal.Footer>
            </>
        )
    }

    handleOrthoInscription = () => {
        this.setState({
            orthoIsncription: true
        })
    }

    /**
     * Vérifie le formulaire de connexion et envoie au serveur pour se connecté.
     * Emet une erreur si les mots de passes ne correspondent pas ou si tous les champs
     * ne sont pas remplis 
     * @param  {} e
     */
    handleInscription = (e) => {
        e.preventDefault()
        let errors = []
        let errorIndicator = {password:false}
        if (this.state.password_confirm != this.state.password){
            errorIndicator.password = true 
            errors.push("Les mots de passe ne correspondent pas")
        }
        ["email","nom","prenom","password"].forEach(field => {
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
            ortho: this.state.ortho,
            password: this.state.password, 
        }
        this.inscription(data)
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

    componentDidMount(){
        this.load_ortho()
    }

    render() {
        const {errorIndicator} = this.state
        const {inscription_reussi} = this.state
        const {errors} = this.state
        const {liste_ortho} = this.state
        const {orthoIsncription} = this.state
        if (inscription_reussi)
            return <this.successMessage/>
        return (
            <>
            <DialogTitle  id="dialog-title" onClose={this.props.handleClose}> 
                    Inscrivez-vous
                    {orthoIsncription ? "" : 
                    <div className="small-text text-muted ">Vous êtes orthophoniste ? <Link component="button"  onClick={this.handleOrthoInscription} > cliquez ici </Link>
                    </div>
                    }
            </DialogTitle>
            <DialogContent dividers>

            <form noValidate>
                {errors.map(error => (
                <div className="alert alert-danger" role="alert" key={error}>{error}</div>
                ))}
                {orthoIsncription ? "" :  
                <Form.Group controlId="patientID">
                    <Form.Label> Selectionnez votre orthophoniste </Form.Label>
                    <Form.Control as="select"   name='ortho'  onChange={this.handleInputChange}>
                    {liste_ortho.map((ortho,key) => (
                        <option value={ortho.id} key={key}> {ortho.prenom} {ortho.nom} </option>
                    ))}
                    </Form.Control>
                </Form.Group>
                }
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
                <Form.Group controlId="passwordID">
                    <Form.Label>Mot de passe</Form.Label>
                    <Form.Control className={(errorIndicator.password) ?'is-invalid':""} type="password" name='password' placeholder="Entrez votre mot de passe" onChange={this.handleInputChange}/>
                </Form.Group>
                <Form.Group controlId="passwordID">
                    <Form.Label>Confirmez votre mot de passe</Form.Label>
                    <Form.Control  className={(errorIndicator.password)?'is-invalid':""} type="password" name='password_confirm' placeholder="Confirmez votre mot de passe" onChange={this.handleInputChange}/>
                </Form.Group>
                </form>
            </DialogContent>
            <DialogActions>
                <Button variant="contained" onClick={this.handleInscription}>
                S'enregistrer 
                </Button>
            </DialogActions>
            </>
        )
    }
}

export default withStyles(styles, { withTheme: true })(Inscription)


import React, { Component } from 'react';
import {Container,Col,Row,Button,Form, Alert} from 'react-bootstrap';
import Select from "react-select";
import axiosAuth from "../../Axios"

class ParametrePage extends Component 
{
    constructor(){
        super()
        this.state = {
            jours: {},
            changement: false,
            nb_semaineOuverte_rdv: 3,
            debut_jour: "",
            fin_jour: "",
            debut_pause: "",
            fin_pause: ""
        }
    }

    load_orthoParametre(){
        axiosAuth.get("/ortho/parametre/")
            .then(response => {
                const {data} = response
                this.setState({
                    jours: data
                })
            })
            .catch(error => {
                console.log(error.response)
            })
    }

    update_parametre(data){
        axiosAuth.put("/ortho/parametre/update/",data)
            .then(response => {
                this.setState({
                    success: true,
                    changement: false
                })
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
            [e.target.name] : e.target.value,
            changement: true
        })
    }
    
    handleSubmit = () => {
        const data = {
            debut_jour: this.state.debut_jour,
            fin_jour: this.state.fin_jour,
            debutPause_midi: this.state.debut_pause,
            finPause_midi: this.state.fin_pause,
            nb_semaineOuverte_rdv: this.state.nb_semaineOuverte_rdv,
            lundi: this.state.jours.lundi, 
            mardi : this.state.jours.mardi, 
            mercredi : this.state.jours.mercredi, 
            jeudi : this.state.jours.jeudi, 
            vendredi : this.state.jours.vendredi, 
            samedi : this.state.jours.samedi 
        }
        this.update_parametre(data)
    }

    handleSelectSemaine = (nb_semainesSelected) => {
        this.setState({
            nb_semaineOuverte_rdv: nb_semainesSelected.value,
            changement: true
        })
    }

    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */
    handleInputCheckbox = (e) =>{
        this.setState({
            jours: {...this.state.jours,[e.target.name]: e.target.checked},
            changement: true
        })
    }

    componentDidMount(){
        this.load_orthoParametre()
    }
    
    render()
    {
        const {jours} = this.state
        const {debut_jour} = this.state
        const {fin_jour} = this.state
        const {debut_pause} = this.state
        const {fin_pause} = this.state
        const {changement} = this.state
        const options = [
            {label:"Fermé", value:0},
            {label:"1 semaine", value:1},
            {label:"2 semaines", value:2},
            {label:"3 semaines", value:3},
            {label:"4 semaines", value:4},
            {label:"5 semaines", value:5},
            {label:"6 semaines", value:6},
            {label:"7 semaines", value:7},
            {label:"8 semaines", value:8},
        ]
        return (
            <>
            <Container>
                <Row className="justify-content-md-center">
                    <Col md="6"> 
                    <h1> Paramètres</h1>
                    {this.state.success ? 
                        <Alert variant="success">
                            Les modifications ont été enregistrées
                        </Alert>
                    :""}
                    <Form>
                        Ouverture de la plage de rendez-vous:
                        <Select
                            onChange = {this.handleSelectSemaine}
                            options={options}
                            value={options.find(option => option.value == this.state.nb_semaineOuverte_rdv)}
                            menuPortalTarget={document.body}
                        />
                        <Form.Group controlId="debut_jourID">
                            <Form.Label> Début de journée:</Form.Label>
                            <Form.Control type="time" name='debut_jour' defaultValue = {debut_jour}  onChange={this.handleInputChange}/>
                        </Form.Group>
                        <Form.Group controlId="fin_jourID">
                            <Form.Label> Fin de journée: </Form.Label>
                            <Form.Control type="time" name='fin_jour' defaultValue = {fin_jour}  onChange={this.handleInputChange}/>
                        </Form.Group>
                        <Form.Group controlId="debut_pauseID">
                            <Form.Label> Début de pause du midi:</Form.Label>
                            <Form.Control type="time" name='debut_pause' defaultValue = {debut_pause}  onChange={this.handleInputChange}/>
                        </Form.Group>
                        <Form.Group controlId="fin_pauseID">
                            <Form.Label> Fin de pause du midi: </Form.Label>
                            <Form.Control type="time" name='fin_pause' defaultValue = {fin_pause}  onChange={this.handleInputChange}/>
                        </Form.Group>
                        Liste des jours de travail:
                        <Form.Group controlId="lundiBox">
                            <Form.Check type="checkbox" name="lundi" label="Lundi" checked={jours.lundi} onChange={this.handleInputCheckbox} />
                        </Form.Group>
                        <Form.Group controlId="mardiBox">
                            <Form.Check type="checkbox" name="mardi" label="Mardi" checked={jours.mardi} onChange={this.handleInputCheckbox} />
                        </Form.Group>
                        <Form.Group controlId="mercrediBox">
                            <Form.Check type="checkbox" name="mercredi" label="Mercredi" checked={jours.mercredi} onChange={this.handleInputCheckbox} />
                        </Form.Group>
                        <Form.Group controlId="jeudiBox">
                            <Form.Check type="checkbox" name="jeudi" label="Jeudi" checked={jours.jeudi} onChange={this.handleInputCheckbox} />
                        </Form.Group>
                        <Form.Group controlId="vendrediBox">
                            <Form.Check type="checkbox" name="vendredi" label="Vendredi" checked={jours.vendredi} onChange={this.handleInputCheckbox} />
                        </Form.Group>
                        <Form.Group controlId="samediBox">
                            <Form.Check type="checkbox" name="samedi" label="Samedi" checked={jours.samedi} onChange={this.handleInputCheckbox} />
                        </Form.Group>
                    </Form>
                {changement ? 
                <Button variant="primary"  onClick={this.handleSubmit}>
                    Enregistrer
                </Button>
                :
                <Button variant="primary"  disabled>
                    Enregistrer
                </Button>
                }
                    </Col>
                </Row>>
            </Container>
        </>
        );
    }
}

export default ParametrePage
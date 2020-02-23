import React, { Component } from 'react';
import {Container,Col,Row,Button,Form, Alert,Table} from 'react-bootstrap';
import Select from "react-select";
import axiosAuth from "../../Axios"

class ParametrePage extends Component 
{
    constructor(){
        super()
        this.state = {
            jours: [],
            changement: false,
            nb_semaineOuverte_rdv: 0,
            errors : []
        }
    }

    load_orthoParametre(){
        axiosAuth.get("/ortho/parametre/")
            .then(response => {
                const {data} = response
                let jours = []
                jours.push(data.lundi)
                jours.push(data.mardi)
                jours.push(data.mercredi)
                jours.push(data.jeudi)
                jours.push(data.vendredi)
                jours.push(data.samedi)
                this.setState({
                    jours,
                    nb_semaineOuverte_rdv: data.nb_semaineOuverte_rdv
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
                let {errors} = this.state
                errors.push("Heure incorrecte")
                this.setState({
                    errors,
                    changement: false
                })
            })
    }

    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */
    handleInputHoraireChange = (jour_id,horaire_name,e) =>{
        e.preventDefault()
        let {jours} = this.state
        let jour = jours.find(jour => jour.id == jour_id)
        switch(horaire_name){
            case "debut_jour":
                jour.debut_jour = e.target.value
                break
            case "debutPause_midi":
                jour.debutPause_midi = e.target.value
                break
            case "finPause_midi":
                jour.finPause_midi = e.target.value
                break
            case "fin_jour":
                jour.fin_jour = e.target.value
                break
            default:break
        }
        this.setState({
            jours,
            changement: true
        })
    }
    
    handleSubmit = () => {
        const {jours} = this.state
        const data = {
            lundi : jours[0],
            mardi : jours[1],
            mercredi : jours[2],
            jeudi : jours[3],
            vendredi : jours[4],
            samedi : jours[5],
            nb_semaineOuverte_rdv: this.state.nb_semaineOuverte_rdv,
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
    handleInputCheckbox = (jour_id,e) =>{
        let {jours} = this.state
        jours.find(jour => jour.id == jour_id).jourOnOff = e.target.checked
        this.setState({
            jours,
            changement: true
        })
    }

    componentDidMount(){
        this.load_orthoParametre()
    }
    
    render()
    {
        const {jours} = this.state
        const {changement} = this.state
        const {errors} = this.state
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
                    <Col md="11"> 
                    <h1> Paramètres</h1>
                    {this.state.success ? 
                        <Alert variant="success">
                            Les modifications ont été enregistrées
                        </Alert>
                    :""}
                    {errors.map(error => (
                        <Alert variant="danger" key={error}>{error}</Alert>
                    ))}
                    <Form>
                        Ouverture de la plage de rendez-vous:
                        <Select
                            onChange = {this.handleSelectSemaine}
                            options={options}
                            value={options.find(option => option.value == this.state.nb_semaineOuverte_rdv)}
                            menuPortalTarget={document.body}
                        />

                        <Table responsive striped bordered hover size="sm">
                            <thead>
                                <tr>
                                    <th> Lundi </th>
                                    <th> Mardi </th>
                                    <th> Mercredi </th>
                                    <th> Jeudi </th>
                                    <th> Vendredi </th>
                                    <th> Samedi </th>
                                </tr>
                            </thead>
                            <tbody>
                                    <tr>
                                        {jours.map(jour => (
                                        <td key={jour.id}>
                                            <Form.Group controlId="jourOnOffid">
                                                <Form.Check type="checkbox" name="jourOnOff" label="On / Off" checked={jour.jourOnOff} onChange={this.handleInputCheckbox.bind(this,jour.id)} />
                                            </Form.Group>
                                        </td>
                                        ))}
                                    </tr>
                                    <tr>
                                        {jours.map(jour => (
                                        <td key={jour.id}>
                                            <Form.Group controlId="debut_jourID">
                                                <Form.Label> Début de journée:</Form.Label>
                                                <Form.Control type="time" name="debut_jour" defaultValue = {jour.debut_jour}  onChange={this.handleInputHoraireChange.bind(this,jour.id,"debut_jour")}/>
                                            </Form.Group>
                                        </td>
                                        ))}
                                    </tr>
                                    <tr>
                                        {jours.map(jour => (
                                        <td key={jour.id}>
                                            <Form.Group controlId="debut_pauseID">
                                                <Form.Label> Début de pause du midi:</Form.Label>
                                                <Form.Control type="time" name="debutPause_midi" defaultValue = {jour.debutPause_midi} onChange={this.handleInputHoraireChange.bind(this,jour.id,"debutPause_midi")}/>
                                            </Form.Group>
                                        </td>
                                        ))}
                                    </tr>
                                    <tr>
                                        {jours.map(jour => (
                                        <td key={jour.id}>
                                            <Form.Group controlId="fin_pauseID">
                                                <Form.Label> Fin de pause du midi: </Form.Label>
                                                <Form.Control type="time" name="debutPause_midi" defaultValue = {jour.finPause_midi}  onChange={this.handleInputHoraireChange.bind(this,jour.id,"finPause_midi")}/>
                                            </Form.Group>
                                        </td>
                                        ))}
                                    </tr>
                                    <tr>
                                        {jours.map(jour => (
                                        <td key={jour.id}>
                                            <Form.Group controlId="fin_jourID">
                                                <Form.Label> Fin de journée: </Form.Label>
                                                <Form.Control type="time" name="fin_jour" defaultValue = {jour.fin_jour}  onChange={this.handleInputHoraireChange.bind(this,jour.id,"fin_jour")}/>
                                            </Form.Group>
                                        </td>
                                        ))}
                                    </tr>
                            </tbody>
                        </Table>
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
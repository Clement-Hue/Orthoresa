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
                let jours = []
                jours.push(data.lundi)
                jours.push(data.mardi)
                jours.push(data.mercredi)
                jours.push(data.jeudi)
                jours.push(data.vendredi)
                jours.push(data.samedi)
                this.setState({
                    jours,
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
    handleInputHoraireChange = (jour_id,horaire_name,e) =>{
        e.preventDefault()
        console.log(horaire_name)
        console.log(e)
        let {jours} = this.state
        let jour = jours.find(jour => jour.id == jour_id).jourOnOff 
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
        console.log(this.state.jours)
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
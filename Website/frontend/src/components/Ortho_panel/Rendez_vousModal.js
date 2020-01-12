import React, { Component } from 'react';
import {Button,Modal,Form } from 'react-bootstrap';
import { guid } from 'react-agenda';
import moment from 'moment'
import axios from 'axios';
import cookie from 'react-cookies';
 

export default class Rendez_vousModal extends Component {
    constructor(props)
    {
        super(props)
        this.state = {
          jour : '',
          heureDebut : '',
          heureFin:'',
          patient : 0,
          list_patient:[]
        }
    }
    load_Patients()
    /* Charge les patients que l'ortho possède */
    {
      const options = {
        url:  "/api/liste_patient/",
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
      };
      
    axios(options)
        .then(response => {
            this.setState({
                list_patient:response.data
            })

        }).catch(error => {
            console.log("error",error);
        });
    }
    

    handleSubmit = () => {
        /* Pour afficher correctement les itmes dans l'agenda */
        var startDateTime = moment(this.state.jour +' ' + this.state.heureDebut).toDate()
        var endDateTime = moment(this.state.jour +' ' + this.state.heureFin).toDate()
        var newItem = {
          startDateTime: startDateTime, 
          endDateTime: endDateTime,
          classes: "color-1",
          _id: guid()
        }
        var items = this.props.items
        items.push(newItem)
        this.addRendez_vous(items,newItem)
      }

    addRendez_vous(items,newItem) {
        /* Parse les datas pour la database */
        this.props.closeModal()
        let data = {}
        data['jour']= this.state.jour
        data['debut'] = this.state.heureDebut
        data['fin'] = this.state.heureFin
        data['patient'] = this.state.patient
        console.log(data)
    }
    
    handleInputChange = (e) =>{
        e.preventDefault()
        this.setState({
            [e.target.name] : e.target.value
        })
    }
    componentDidMount(){
        this.setState({
            jour : this.props.dateDebut, 
            heureDebut: this.props.heureDebut, 
            heureFin: this.props.heureFin
        })
        this.load_Patients()
    }

    render(){
        const {jour} = this.state
        const {heureDebut} = this.state
        const {heureFin} = this.state
        const list_patient = this.state.list_patient.map((patient,key) => {
            return (<option value={patient.id} key={key}> {patient.prenom} {patient.nom} </option>)
        })
        return(
            <>
            <Modal.Body>
                <Modal.Title>Ajouter un rendez vous</Modal.Title>
                <Form>
                <Form.Group controlId="patientID">
                    <Form.Label> Choix du patient</Form.Label>
                    <Form.Control as="select" name='patient' defaultValue="0" onChange={this.handleInputChange}>
                    <option disabled value="0" > Choisir un patient </option>
                    {list_patient}
                    </Form.Control>
                </Form.Group>
                <Form.Group controlId="debutID">
                    <Form.Label> Jour</Form.Label>
                    <Form.Control type="date" name='jour' defaultValue= {jour} onChange={this.handleInputChange}/>
                </Form.Group>
                <Form.Group controlId="debutID">
                    <Form.Label> Heure de début</Form.Label>
                    <Form.Control type="time" name='heureDebut' defaultValue={heureDebut} onChange={this.handleInputChange} />
                </Form.Group>
                <Form.Group controlId="finID">
                    <Form.Label> Heure de fin</Form.Label>
                    <Form.Control type="time" name='heureFin' defaultValue = {heureFin}  onChange={this.handleInputChange}/>
                </Form.Group>
                </Form>
    
            </Modal.Body>
            <Modal.Footer>
                <Button variant="primary" onClick={this.handleSubmit}>
                Enregistrer 
                </Button>
            </Modal.Footer>
            </>
        )
    }

}
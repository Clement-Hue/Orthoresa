import React, { Component } from 'react';
import AgendaModal from "./AgendaModal";
import {Button,Modal,Form } from 'react-bootstrap';
import { guid } from 'react-agenda';
import moment from 'moment';


export default class Rendez_vousModal extends Component {
    constructor(props)
    {
        super(props)
        this.state = {
          jour : '',
          heureDebut : '',
          heureFin:''
        }
    }

    handleSubmit = () => {
        var startDateTime = moment(this.state.dateDebut +' ' + this.state.heureDebut).toDate()
        var endDateTime = moment(this.state.dateFin +' ' + this.state.heureFin).toDate()
        var newItem = {
          startDateTime: startDateTime, 
          endDateTime: endDateTime,
          classes: "color-2",
          _id: guid()
        }
        var items = this.props.items
        items.push(newItem)
        this.props.Addnew(items,newItem)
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
    }

    render(){
        const {jour} = this.state
        const {heureDebut} = this.state
        const {heureFin} = this.state
        return(
            <>
            <Modal.Body>
                <Modal.Title>Ajouter un rendez vous</Modal.Title>
                <Form>
                <Form.Group controlId="patientID">
                    <Form.Label> Choix du patient</Form.Label>
                    <Form.Control as="select" name='patient'  onChange={this.handleInputChange}/>
                    <option></option>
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
import React, { Component } from 'react';
import {Button,Modal,Form } from 'react-bootstrap';
import { guid } from 'react-agenda';
import moment from 'moment';
import axios from 'axios';
import cookie from 'react-cookies'




export default class AgendaModal extends Component {
  constructor(props)
  {
      super(props)
      this.state = {
        dateDebut : '',
        heureDebut : '',
        dateFin: '',
        heureFin:''
      }
  }
  Create_Absence(param)
  {
    const csrfToken = cookie.load('csrftoken')
    if (csrfToken == undefined)
      return
    const options = {
      url: "/api/panel/Agenda", 
      method: 'POST',
      withCredentials : true,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json;charset=UTF-8',
        'X-CSRFToken': csrfToken
      },
      data: param 
    };
    
    axios(options)
      .then(response => {
        console.log(response)

      }).catch(error => {
        console.log("error",error);
      });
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
    this.addNewEvent(items,newItem)
  }

  addNewEvent (items,newItem ){
    this.setState({selected:[] , items:items});
    this.props.closeModal()
    let data  = {}
    data['debut'] = moment(newItem.startDateTime)
    data['fin'] = moment(newItem.endDateTime)
    this.Create_Absence(data)
  }



  handleInputChange = (e) =>{
    e.preventDefault()
    this.setState({
      [e.target.name] : e.target.value
    })
  }


  componentDidMount(){
      this.setState({
          dateDebut : this.props.dateDebut, 
          heureDebut: this.props.heureDebut, 
          dateFin:  this.props.dateFin,
          heureFin: this.props.heureFin
      })
  }

    render(){
        const {dateDebut} = this.state
        const {heureDebut} = this.state
        const {dateFin} = this.state
        const {heureFin} = this.state
        return(
            <>

          <Modal.Body>
            <Modal.Title>Ajouter une absence</Modal.Title> 
            <Form>
              <Form.Group controlId="debutID">
                <Form.Label> Date de début</Form.Label>
                <Form.Control type="date" name='dateDebut' defaultValue= {dateDebut} onChange={this.handleInputChange}/>
              </Form.Group>
              <Form.Group controlId="debutID">
                <Form.Label> Heure de début</Form.Label>
                <Form.Control type="time" name='heureDebut' defaultValue={heureDebut} onChange={this.handleInputChange} />
              </Form.Group>

              <Form.Group controlId="finID">
                <Form.Label> Date de fin</Form.Label>
                <Form.Control type="date" name='dateFin' defaultValue = {dateFin}  onChange={this.handleInputChange}/>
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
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
        heureFin:'',
        errors:[]
      }
  }
  Create_Absence(param,newItem)
  {
    const csrfToken = cookie.load('csrftoken')
    if (csrfToken === undefined)
      return
    const options = {
      url: "/api/ortho/absence/", 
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
        this.props.setItems(newItem)

      }).catch(error => {
        console.log("error",error);
      });
  }

  handleSubmit = () => {
    var startDateTime = moment(this.state.dateDebut +' ' + this.state.heureDebut).toDate()
    var endDateTime = moment(this.state.dateFin +' ' + this.state.heureFin).toDate()
    var errors = []
    if (moment(startDateTime).toDate() > moment(endDateTime).toDate())
        errors.push('Veuillez saisir des dates correctes')
    if(errors.length > 0){
        this.setState({
            errors : errors
        })
        return
    }
    this.addAbsence(startDateTime,endDateTime)
}


  addAbsence = (startDateTime,endDateTime) => {
    /* Parse les data pour la Database */
    this.props.closeModal()
    var newItem = {
      startDateTime: startDateTime, 
      endDateTime: endDateTime,
      classes: "color-2",
      _id: guid()
    }
    let data  = {}
    data['debut'] = newItem.startDateTime
    data['fin'] = newItem.endDateTime
    this.Create_Absence(data,newItem)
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
        const {errors} = this.state
        return(
            <>

          <Modal.Body>
            <Modal.Title>Ajouter une absence</Modal.Title> 
            <Form>
                {errors.map(error => (
                  <div className="alert alert-danger" role="alert" key={error}>{error}</div>
                  ))}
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
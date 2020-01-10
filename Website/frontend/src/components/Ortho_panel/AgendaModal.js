import React, { Component } from 'react';
import {Button,Modal,Form } from 'react-bootstrap';
import { guid } from 'react-agenda';
import moment from 'moment';


var now = new Date();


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
    if(this.props.selectedCells && this.props.selectedCells.length == 1){
      console.log(this.props.cellHeight)
      this.setState({
          dateDebut : moment(this.props.selectedCells[0]).format('YYYY-MM-DD'),
          heureDebut:  moment(this.props.selectedCells[0]).format('HH:mm'),
          dateFin: moment(this.props.selectedCells[0]).add(this.props.cellHeight,'m').format('YYYY-MM-DD'),
          heureFin:  moment(this.props.selectedCells[0]).add(this.props.cellHeight,'m').format('HH:mm')
      })
    }
    else {
      this.setState({
        dateDebut : moment(this.props.selectedCells[0]).format('YYYY-MM-DD'),
        heureDebut:  moment(this.props.selectedCells[0]).format('HH:mm'),
        dateFin: moment(this.props.selectedCells[1]).format('YYYY-MM-DD'),
        heureFin:  moment(this.props.selectedCells[1]).format('HH:mm')
      })
    }
  }

    render(){
        const {dateDebut} = this.state
        const {heureDebut} = this.state
        const {dateFin} = this.state
        const {heureFin} = this.state
        return(
            <>
            <Modal.Header closeButton>
            <Modal.Title> Ajouter une absence</Modal.Title>
          </Modal.Header>
          <Modal.Body>
  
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
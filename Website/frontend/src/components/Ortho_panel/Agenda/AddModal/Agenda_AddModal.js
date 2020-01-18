import React, { Component } from 'react';
import {Button,Modal,Form } from 'react-bootstrap';
import moment from 'moment';
import AbsenceModal from "./AbsenceModal";
import Rendez_vousModal from "./Rendez_vousModal";




export default class Agenda_AddModal extends Component {
    constructor()
    {
        super()
        this.state = {
            showAbsence : false,
            showRendez_vous : false,
            dateDebut : '',
            heureDebut : '',
            dateFin: '',
            heureFin:''
        }
    }
    openAbsenceModal = () =>{
        this.setState({
        showAbsence : true,
        showRendez_vous : false
        })
    }

    openRendez_vousModal = () =>{
        this.setState({
        showAbsence : false,
        showRendez_vous: true
        })
    }

    /**
     * Check si c'est une range selection ou un click selection et met à jour les states en conséquence
     * pour pré-remplir les formulaire d'ajout d'absence ou de rendez-vous
     */
    componentDidMount(){
        if(this.props.selectedCells && this.props.selectedCells.length == 1){
            this.setState({
                dateDebut : moment(this.props.selectedCells[0]).format('YYYY-MM-DD'),
                heureDebut:  moment(this.props.selectedCells[0]).format('HH:mm'),
                dateFin: moment(this.props.selectedCells[0]).add(this.props.cellHeight,'m').format('YYYY-MM-DD'),
                heureFin:  moment(this.props.selectedCells[0]).add(this.props.cellHeight,'m').format('HH:mm')
            })
        } else {
            this.setState({
                dateDebut : moment(this.props.selectedCells[0]).format('YYYY-MM-DD'),
                heureDebut:  moment(this.props.selectedCells[0]).format('HH:mm'),
                dateFin: moment(this.props.selectedCells[1]).format('YYYY-MM-DD'),
                heureFin:  moment(this.props.selectedCells[1]).format('HH:mm')
            })
        }
    }

    render(){
        return(
          <>
            <Modal.Header closeButton>
              <Modal.Title> Ajouter un événement</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Button variant='link' onClick={this.openRendez_vousModal}>
                Ajouter un rendez-vous
              </Button>
              <Button variant='link' onClick={this.openAbsenceModal} >
                Ajouter une absence
              </Button>
            </Modal.Body>
            {(this.state.showAbsence) ? 
              <AbsenceModal
                {...this.props}
                {...this.state}
              />
            :''} 

            {(this.state.showRendez_vous) ? 
              <Rendez_vousModal
                {...this.props}
                {...this.state}
                />
            :""}

            </>
        )

    }

}
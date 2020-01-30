import React, { Component } from 'react';
import {Button,Modal,ListGroup } from 'react-bootstrap';
import axiosAuth from "../../../Axios"
import moment from 'moment'
import ModifyRdv_Modal from "./ModifyRdv_Modal";

 

export default class InfoRdvModal extends Component {
    constructor(props)
    {
        super(props)
        this.state = {
          heureDebut : '',
          heureFin:'',
          patient : {},
          commentaire : '',
          dateDebut:'',
          showModifyModal : false,
          confirme : false, 
        }
    }
    /**
     * Charge le rendez-vous selectionné
     */
    load_Rendez_vous(){
        axiosAuth.get(`/api/ortho/rendez_vous/${this.props.rdv_id}/`)
          .then(response => {
              var rdv = response.data
              this.setState({
                  patient: rdv.patient,
                  commentaire: rdv.commentaire,
                  confirme: rdv.confirme,
                  dateDebut:  moment(rdv.debut).format('DD MMMM YYYY'),
                  heureDebut: moment(rdv.debut).format('HH:mm'),
                  heureFin: moment(rdv.fin).format('HH:mm'),
              })

          }).catch(error => {
            console.log("error",error);
          });
      }

    handleModify = () =>{
        this.setState({
            showModifyModal : true,
        })
    }
    
    componentDidMount(){
        this.load_Rendez_vous()
    }

    render(){
        const {patient} = this.state
        const {dateDebut} = this.state
        const {heureDebut} = this.state
        const {heureFin} = this.state
        const {commentaire} = this.state
        const {confirme} = this.state
        return(
            <>
            {(this.state.showModifyModal) ? <ModifyRdv_Modal {...this.props} {...this.state}/> :
            <>
            <Modal.Header closeButton>
                <Modal.Title> Information du rendez-vous</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <ListGroup>
                    <ListGroup.Item>Nom du patient : {patient.prenom} {patient.nom} </ListGroup.Item>
                    <ListGroup.Item>Jour du rendez vous: {dateDebut}</ListGroup.Item>
                    <ListGroup.Item>Heure de début: {heureDebut} </ListGroup.Item>
                    <ListGroup.Item>Heure de fin: {heureFin} </ListGroup.Item>
                    <ListGroup.Item>Commentaire: {commentaire} </ListGroup.Item>
                   {(confirme) ? "" : <ListGroup.Item> Le rendez-vous n'est pas confirmé </ListGroup.Item>}
                </ListGroup>
            </Modal.Body>
            <Modal.Footer>
                    <Button variant="primary" onClick={this.handleModify}>Modifier </Button>
            </Modal.Footer>
            </>
            }
            
            </>
        )
    }

}
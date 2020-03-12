import React, { Component } from 'react';
import {Button,Modal,ListGroup, Spinner} from 'react-bootstrap';
import axiosAuth from "Components/Axios";
import moment from 'moment'
import ModifyRdv_Modal from "./ModifyRdv_Modal";
import {connect} from 'react-redux'
import * as actions from "Components/store/actions/auth"

 

class InfoRdvModal extends Component {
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
          loading:false
        }
    }
    /**
     * Charge le rendez-vous selectionné
     */
    load_Rendez_vous(){
        axiosAuth.get(`/ortho/rendez_vous/${this.props.rdv_id}/`)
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
    /**
     * Supprime le rendez-vous
     */
    handleDelete = () => {
        const {rdv_id} = this.props
        this.setState({loading:true})
        axiosAuth.delete(`/ortho/rendez_vous/${rdv_id}/supprime/`)
            .then(response => {
                this.props.delete_event(rdv_id,"rdv")
                this.props.closeModal();
                this.props.alert_rdv_nonConfirme()
            })
            .catch(error => {
                console.log(error.response)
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
        if (this.state.showModifyModal)
            return <ModifyRdv_Modal {...this.props} {...this.state}/> 
        return(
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
            <Modal.Footer className="justify-content-between">
                {this.state.loading ?
                    <Button variant="danger" disabled>
                        <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                            Suppression...
                    </Button>
                    :
                    <Button variant="danger" onClick={this.handleDelete}>Supprimer </Button>
                }
                    <Button variant="primary" onClick={this.handleModify}>Modifier </Button>
            </Modal.Footer>
            </>
        )
    }

}

const mapDispatchToProps = dispatch => {
    return {
      alert_rdv_nonConfirme: () => dispatch(actions.alert_rdv_nonConfirme())
    }
}
  
export default connect(null,mapDispatchToProps )(InfoRdvModal)

import React, { Component } from 'react';
import {Table,Spinner } from 'react-bootstrap';
import {Container, Button, IconButton} from "@material-ui/core"
import {CheckCircleOutlineSharp, HighlightOff} from "@material-ui/icons"
import { withStyles } from "@material-ui/core/styles";
import axiosAuth from "../../Axios";
import Select from "react-select";
import AjoutPatientModal from "./ajout_patientModal";
import * as actions from "../../store/actions/auth"
import {connect} from 'react-redux'

const styles = theme => ({
    activeButton: {
        fill: "#006600",
    }
})


class listePatientPage extends Component 
{
    constructor(){
        super()
        this.state = {
            liste_patient: [],
            activatedPatient_id : -1,
            loading: false,
        }
    }

    /**
     * Liste de tous les patient (actif ou non) que possède l'orthophoniste
     */
    load_patient(){
        axiosAuth.get("/ortho/patient/")
            .then(response => {
                this.setState({
                    liste_patient: response.data
                })
            })
    }

    /**
     * Active le patient lorsqu'on a cliqué sur le bouton activé et met à jour la liste des
     * patient affiché, émet l'action alert_nonActive_patient pour mettre à jour l'icone "Nouveau" 
     * à côté de l'onglet "liste des patients"
     * @param {int} patient_id: id du patient à activer
     */
    activate_patient (patient_id) {
        this.setState({
            activatedPatient_id: patient_id,
            loading:true
        })
        axiosAuth.put(`/ortho/patient/${patient_id}/activation/`)
            .then(response => {
                let index = this.state.liste_patient.findIndex(patient => patient.id == patient_id)
                let liste_patient = [...this.state.liste_patient]
                liste_patient[index].is_active = true
                this.setState({
                    liste_patient,
                })
                this.props.alert_nonActive_patient()
            })
            .catch(error => {
                this.setState({
                    loading:false
                })
                alert("Une erreur s'est produite")
                console.log(error)
            })
    }

    /**
     * Supprime un patient lorsqu'on a cliqué sur supprimé, et met à jour la liste des patient
     * affiché.
     * Demande à l'orthophoniste confirmation avant suppresion
     */
    supprime_patient = (patient_id) => {
        if (!confirm(`Êtes-vous sûr de vouloir supprimer ce patient ?`))
            return
        axiosAuth.delete(`/ortho/patient/${patient_id}/supprime/`)
            .then(response => {
                // Suppression du patient de la liste des patient
                let index = this.state.liste_patient.findIndex(patient => patient.id == patient_id);
                let liste_patient = [...this.state.liste_patient];
                liste_patient.splice(index,1);
                this.setState({
                    liste_patient,
                })
            })
            .catch(error => {
                alert("Une erreur s'est produite")
                console.log(error.response)
            })

    }

    /**
     * Change la durée de rendez-vous d'un patient donnée
     * @param {int} patient_id: id du patient à changer la durée de rendez-vous
     * @param {str} selectRdvDuration: durée de rendez-vous selectionné
     */
    change_rdv_duration = (patient_id,selectRdvDuration) => {
        axiosAuth.put(`/ortho/patient/${patient_id}/update/`,{
            rdv_duration: selectRdvDuration.value
        })
        .catch(error => {
            console.log(error.response)
        })
    }

    ajout_patient = (new_patient) => {
        this.setState({
           liste_patient: [...this.state.liste_patient,new_patient] 
        })
    }


    /**
     * liste des patients non active représenté sous forme de tableau.
     * Bouton d'activation présent pour pouvoir activé le patient
     */
    listPatient_nonActive = () => {
        const {liste_patient} = this.state
        const {classes} = this.props
        return (
            <Table responsive striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th colSpan="2"> Liste des patients non activé</th>
                    </tr>
                </thead>
                <tbody>
                {liste_patient.map(patient => {
                    if (!patient.is_active) 
                    return <tr key={patient.id}>
                        <td style={{width: "75%"}}>
                            {patient.nom} {patient.prenom}
                        </td>
                        <td>
                            {(this.state.activatedPatient_id == patient.id && this.state.loading)?
                            <Button variant="contained" disabled>
                                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true"  />
                                    Envoie du mail d'activation...
                            </Button>
                            :
                            <IconButton 
                             onClick={this.activate_patient.bind(this,patient.id)} 
                             >
                                 <CheckCircleOutlineSharp className={classes.activeButton}/>
                            </IconButton>
                            }
                        </td>
                        <td>
                            <IconButton color="secondary"  onClick={this.supprime_patient.bind(this,patient.id)} >
                                <HighlightOff/>
                            </IconButton>
                        </td>
                    </tr>
                })}
                </tbody>
            </Table>
        )
    } 


    /**
     * Liste des patients active représenté sous forme de tableau.
     * Bouton de suppression disponbile pour supprimé le patient
     * SelectBox disponible pour changer la durée de rendez-vous d'un patient donné
     */
    listPatient_Active= () => {
        const {liste_patient} = this.state
        const options = [
            {label:"15 min", value:"00:15:00"},
            {label:"30 min", value:"00:30:00"},
            {label:"45 min", value:"00:45:00"},
            {label:"60 min", value:"01:00:00"},
            {label:"90 min", value:"01:30:00"},
            {label:"120 min", value:"02:00:00"},
        ]
        return (
            <Table responsive striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th> Liste des patients </th>
                        <th>Durée rendez-vous</th>
                    </tr>
                </thead>
                <tbody>
                    {liste_patient.map(patient => {
                        if (patient.is_active) 
                        return <tr key={patient.id}>
                            <td>
                                {patient.nom} {patient.prenom} 
                            </td>
                            <td >
                                <Select
                                    onChange = {this.change_rdv_duration.bind(this,patient.id)}
                                    options={options}
                                    defaultValue={options.find(option => option.value == patient.details.rdv_duration)}
                                    menuPortalTarget={document.body}
                                />
                            </td>
                            <td>
                                <Button color="secondary"  onClick={this.supprime_patient.bind(this,patient.id)} variant="contained">
                                   Supprimer 
                                </Button>
                            </td>
                        </tr>
                    })}
                </tbody>
            </Table>
        )
    } 

    componentDidMount(){
        this.load_patient()
    }


    render()
    {
        return (
            <>
                <Container maxWidth="sm">
                    <AjoutPatientModal ajout_patient={this.ajout_patient}/>
                    <this.listPatient_nonActive/>
                    <this.listPatient_Active/>
                </Container>
            </>
        );
    }
}


const mapDispatchToProps = dispatch => {
    return {
      alert_nonActive_patient: () => dispatch(actions.alert_nonActive_patient())
    }
}
  
export default connect(null,mapDispatchToProps )(withStyles(styles)(listePatientPage));

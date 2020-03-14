import React, { Component } from 'react';
import {Table } from 'react-bootstrap';
import {DialogTitle,Dialog,DialogActions,DialogContent, DialogContentText,Snackbar,Container, Button, CircularProgress} from "@material-ui/core"
import Alert from '@material-ui/lab/Alert';
import { withStyles } from "@material-ui/core/styles";
import axiosAuth from "../../Axios";
import Select from "react-select";
import AjoutPatientModal from "./ajout_patientModal";
import * as actions_alerte from "../../store/actions/alerte"
import {connect} from 'react-redux'

const styles = theme => ({
    activeButton: {
        color: "#006600",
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
            successChange: false,
            showConfirme: false,
            refused: false,
            patient_id: -1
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
     * patient affiché, émet l'action nonActive_patient_diminish pour mettre à jour l'icone "Nouveau" 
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
                let index = this.state.liste_patient.findIndex(patient => patient.id === patient_id)
                let liste_patient = [...this.state.liste_patient]
                liste_patient[index].is_active = true
                this.setState({
                    liste_patient,
                })
                // Met à jour l'indicateur dans le menu
                this.props.nonActive_patient_diminish()
            })
            .catch(error => {
                this.setState({
                    loading:false
                })
                alert("Une erreur s'est produite")
            })
    }

    /**
     * Supprime un patient lorsqu'on a cliqué sur supprimé, et met à jour la liste des patient
     * affiché.
     * Demande à l'orthophoniste confirmation avant suppresion
     * @param {int} patient_id: id du patient à supprimé
     * @param {bool} refused: permet de savoir si le patient a été supprimé ou refusé
     */
    supprime_patient () {
        const {patient_id, refused} = this.state
        this.handleCloseConfirme()
        axiosAuth.delete(`/ortho/patient/${patient_id}/supprime/`)
            .then(response => {
                // Suppression du patient de la liste des patient
                let index = this.state.liste_patient.findIndex(patient => patient.id === patient_id);
                let liste_patient = [...this.state.liste_patient];
                liste_patient.splice(index,1);
                this.setState({
                    liste_patient,
                })
                if (refused === true){
                    // Met à jour l'indicateur dans le menu
                    this.props.nonActive_patient_diminish()
                }
            })
            .catch(error => {
                alert("Une erreur s'est produite")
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
        .then(response => {
            this.setState({
                successChange:true
            })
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
     * Ouvre le dialog de confirmation et met à jour le state patient_id 
     * @param {int} patient_id : id du patient
     * @param {bool} refused : permet de savoir si l'ortho a refusé ou supprimé un patient
     */
    handleDeletePatient(patient_id,refused){
        this.setState({
            patient_id,
            refused,
            showConfirme:true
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
                        <th colSpan="3"> Liste des patients non activé</th>
                    </tr>
                </thead>
                <tbody>
                {liste_patient.map(patient => {
                    if (!patient.is_active) 
                        return <tr key={patient.id}>
                            <td style={{width: "75%"}}>
                                {patient.nom} {patient.prenom}
                            </td>
                            <td style={{textAlign:"center"}}> 
                                {(this.state.activatedPatient_id === patient.id && this.state.loading)?
                                <CircularProgress size={20} />
                                :
                                <Button className={classes.activeButton} onClick={this.activate_patient.bind(this,patient.id)} >
                                    Valider
                                </Button>
                                }
                            </td>
                            <td>
                                <Button color="secondary"  onClick={this.handleDeletePatient.bind(this,patient.id,true)} >
                                    Refuser
                                </Button>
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
                                        defaultValue={options.find(option => option.value === patient.details.rdv_duration)}
                                        menuPortalTarget={document.body}
                                    />
                                </td>
                                <td>
                                    <Button color="secondary"  onClick={this.handleDeletePatient.bind(this,patient.id,false)} variant="contained">
                                    Supprimer 
                                    </Button>
                                </td>
                            </tr>
                    })}
                </tbody>
            </Table>
        )
    } 

    /**
     * Dialog de demande confirmation lorsque l'ortho refuse ou supprime un patient
     */
    dialogConfirme = () => {
        const {showConfirme,refused} = this.state
        return (
            <Dialog
            open={showConfirme}
            onClose={this.handleCloseConfirme}
            aria-labelledby="alert-supprime-patient"
            aria-describedby="alert-confirmation"
          >
                <DialogTitle id="alert-supprime-patient">Êtes-vous sûr de vouloir {refused ? "refuser" : "supprimer"} ce patient ?</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-confirmation">
                        Si vous continuez ce patient sera définitivement supprimé
                    </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                    <Button onClick={this.handleCloseConfirme} color="primary">
                        Annuler
                    </Button>
                    <Button onClick={this.supprime_patient.bind(this)} color="secondary" variant="contained" autoFocus>
                        {refused ? "Refuser" : "Supprimer"}
                    </Button>
                </DialogActions>
          </Dialog>
        )
    }

    handleCloseAlert = (event,reason) => {
        if (reason === "clickaway")
            return;
        this.setState({
            successChange:false
        })
    }

    handleCloseConfirme = () => {this.setState({showConfirme:false})}

    componentDidMount(){
        this.load_patient()
    }


    render()
    {
        const {successChange} = this.state
        return (
            <>
            <this.dialogConfirme/>
                <Container maxWidth="sm">
                    <Snackbar 
                    anchorOrigin={{vertical:"top",horizontal:"center"}} 
                    open={successChange}
                    autoHideDuration={1500} 
                    onClose={this.handleCloseAlert}
                    >
                        <Alert onClose={this.handleCloseAlert} variant="filled"  severity="success">
                            Modification effectuée !
                        </Alert>
                    </Snackbar>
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
      nonActive_patient_diminish: () => dispatch(actions_alerte.nonActive_patient_diminish())
    }
}
  
export default connect(null,mapDispatchToProps )(withStyles(styles)(listePatientPage));

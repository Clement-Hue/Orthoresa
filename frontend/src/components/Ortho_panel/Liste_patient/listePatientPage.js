import React, { Component } from 'react';
import {DialogTitle,Dialog,DialogActions,DialogContent, DialogContentText,
    Snackbar,Container, Button, CircularProgress,
    Table, TableBody, TableCell, TableContainer, TableHead, 
    TableRow, Select,MenuItem} from "@material-ui/core"
import Alert from '@material-ui/lab/Alert';
import { withStyles } from "@material-ui/core/styles";
import axiosAuth from "../../Axios";
import AjoutPatientModal from "./ajout_patientModal";
import * as actions_alerte from "../../store/actions/alerte"
import {connect} from 'react-redux'

const styles = theme => ({
    activeButton: {
        color: "#006600",
    },
    rowTitle:{
        backgroundColor: "#e99b63",
    },
    buttonDelete:{
        borderRadius:"20px",
    },
    tableRow:{
        '&:nth-of-type(odd)': {
            backgroundColor: "#f9e2d2"
          },
          "&:hover":{
              backgroundColor:"#f2c6a6"
          }
    },
    tableNonActive:{
        marginTop:10,
        marginBottom:10
    },
    select:{
        minWidth: 150,
        backgroundColor:"#f9e2d2",
        border:"solid",
        borderColor:"#f2c6a6",
        textAlign:"center"
    }
})

const TitleCell = withStyles(theme => ({
    root:{
        fontWeight:"bold",
    }
  }))(TableCell);

  const StyledTableCell = withStyles({
    root:{
    }
  })(TableCell)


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
     * @param {object} e:
     */
    change_rdv_duration = (patient_id,e) => {
        axiosAuth.put(`/ortho/patient/${patient_id}/update/`,{
            rdv_duration: e.target.value
        })
        .then(response => {
            this.setState({
                successChange:true
            })
        })
        .catch(error => {
            console.log(error)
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
            <TableContainer className={classes.tableNonActive}>
                <Table size="small" aria-label="liste-patient-nonActive" >
                    <TableHead>
                        <TableRow className={classes.rowTitle}>
                            <TitleCell colSpan={3}>Liste des patients non activé</TitleCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                    {liste_patient.map(patient => (
                        !patient.is_active ? (
                            <TableRow className={classes.tableRow} key={patient.id}>
                                <StyledTableCell style={{width:"60%"}}>
                                    {patient.nom} {patient.prenom}
                                </StyledTableCell>
                                <StyledTableCell style={{textAlign:"center"}}>
                                    {(this.state.activatedPatient_id === patient.id && this.state.loading)?
                                    <CircularProgress size={20} />
                                    :
                                    <Button className={classes.activeButton} onClick={this.activate_patient.bind(this,patient.id)} >
                                       Accepter 
                                    </Button>
                                    }
                                </StyledTableCell>
                                <StyledTableCell>
                                    <Button color="secondary"  onClick={this.handleDeletePatient.bind(this,patient.id,true)} >
                                        Refuser
                                    </Button>
                                </StyledTableCell>
                            </TableRow>
                        ):undefined 
                    ))}
                    </TableBody>
                </Table>
            </TableContainer>
        )
    } 


    /**
     * Liste des patients active représenté sous forme de tableau.
     * Bouton de suppression disponbile pour supprimé le patient
     * SelectBox disponible pour changer la durée de rendez-vous d'un patient donné
     */
    listPatient_Active= () => {
        const {liste_patient} = this.state
        const {classes} = this.props
        const options = [
            {label:"15 min", value:"00:15:00"},
            {label:"30 min", value:"00:30:00"},
            {label:"45 min", value:"00:45:00"},
            {label:"60 min", value:"01:00:00"},
            {label:"90 min", value:"01:30:00"},
            {label:"120 min", value:"02:00:00"},
        ]
        return (
            <TableContainer  >
                <Table size="small" aria-label="liste-patient-active">
                    <TableHead>
                        <TableRow className={classes.rowTitle}>
                            <TitleCell colSpan={1}>Liste des patients</TitleCell>
                            <TitleCell colSpan={2}>Durée des rendez-vous</TitleCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {liste_patient.map(patient => (
                            patient.is_active ? (
                                <TableRow className={classes.tableRow} key={patient.id}>
                                    <StyledTableCell > {patient.nom} {patient.prenom} </StyledTableCell>
                                    <StyledTableCell>
                                        <Select
                                            id="select-rdv-duration"
                                            name="rdv_duration"
                                            onChange = {this.change_rdv_duration.bind(this,patient.id)}
                                            defaultValue={patient.details.rdv_duration}
                                            className={classes.select}
                                        >
                                        {options.map((option,key) => (
                                            <MenuItem value={option.value} key={key}> {option.label} </MenuItem>
                                        ))}
                                        </Select>
                                    </StyledTableCell>    
                                    <StyledTableCell>
                                        <Button className={classes.buttonDelete} color="secondary"  variant="contained" onClick={this.handleDeletePatient.bind(this,patient.id,false)} >
                                        Supprimer 
                                        </Button>
                                    </StyledTableCell>
                                </TableRow>
                            ) :undefined 
                        ))}
                    </TableBody>
            </Table>
        </TableContainer>
        )
    } 

    /**
     * Dialog de demande confirmation lorsque l'ortho refuse ou supprime un patient
     */
    dialogConfirme = () => {
        const {showConfirme,refused} = this.state
        const {classes} = this.props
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
                    <Button className={classes.buttonDelete} onClick={this.supprime_patient.bind(this)} color="secondary" variant="contained" autoFocus>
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

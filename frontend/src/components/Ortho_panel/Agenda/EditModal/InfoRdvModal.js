import React, { Component } from 'react';
import {DialogActions, DialogContent, Typography,
    Grid, Button, List,  ListItem, ListItemText,
    CircularProgress,  DialogTitle, ListItemIcon } from "@material-ui/core"
import {Warning, Person, Event, Comment, Schedule } from "@material-ui/icons"
import { withStyles } from "@material-ui/core/styles";
import axiosAuth from "Components/Axios";
import moment from 'moment'
import ModifyRdv_Modal from "./ModifyRdv_Modal";
import {connect} from 'react-redux'
import * as actions_alerte from "Components/store/actions/alerte"

 
const styles = theme => ({
    buttonModify: {
        backgroundColor: "#cc7000",
        borderRadius:15,
        "&:hover":{
            backgroundColor: "#ffa333"
        }
    },
    buttonDelete:{
        backgroundColor: "#ff4d4d",
        borderRadius:15,
        "&:disabled": {
            backgroundColor: "#ff9999",
        },
        "&:hover":{
            backgroundColor: "#ff9999",
        }
    },
    dialogFooter:{
        display: "flex",
        justifyContent: "space-between"
    },
    iconWarning:{
        color:"#cc7a00"
    },
    warning:{
        color:"#cc7a00",
        fontWeight:"bold"
    }
})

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
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été supprimé
                this.props.alert_nonConfirme_rdv()
            })
            .catch(error => {
                console.log(error.response)
            })
    }
    
    componentDidMount(){
        this.load_Rendez_vous()
    }

    render(){
        const {dateDebut,heureDebut,heureFin,commentaire} = this.state
        let minutes = moment(heureFin,"HH:mm").diff(moment(heureDebut,"HH:mm"),"minutes") 
        const hours = Math.floor(minutes / 60)
        minutes = minutes % 60
        const {patient,confirme} = this.state
        const {classes} = this.props
        if (this.state.showModifyModal)
            return <ModifyRdv_Modal {...this.props} {...this.state}/> 
        return(
            <>
            <DialogTitle>
                Information du rendez-vous
            </DialogTitle>
            <DialogContent dividers>
                <List aria-label="info-rendez-vous">
                    <ListItem>
                        <ListItemIcon>
                            <Person />
                        </ListItemIcon>
                        <ListItemText primary="Nom du patient" secondary={`${patient.prenom} ${patient.nom}` }/> 
                    </ListItem>
                    <ListItem>
                        <ListItemIcon>
                            <Event />
                        </ListItemIcon>
                        <ListItemText primary="Jour du rendez-vous" secondary={`${dateDebut}`}/> 
                    </ListItem>
                    <ListItem>
                        <ListItemIcon>
                            <Schedule />
                        </ListItemIcon>
                        <ListItemText primary="Durée" secondary=
                        {`${hours > 0 ?  `${hours} heure(s)` : ""} ${minutes > 0 ? `${minutes} minutes` :""} (${heureDebut} - ${heureFin})`}
                        /> 
                    </ListItem>
                    {commentaire !== "" ? 
                    <ListItem>
                        <ListItemIcon>
                            <Comment />
                        </ListItemIcon>
                        <ListItemText primary="Commentaire" secondary={`${commentaire}`}/> 
                    </ListItem>
                    :""}
                    {confirme ? "" :
                    <ListItem>
                        <ListItemIcon>
                            <Warning className={classes.iconWarning} size={40}/>
                        </ListItemIcon>
                        <ListItemText primary={
                            <Typography className={classes.warning} >
                                    Le rendez-vous n'est pas confirmé
                            </Typography>
                            }
                             />
                    </ListItem>
                    }
                </List>
            </DialogContent>
            <DialogActions>
                <Grid container justify="space-between">
                {this.state.loading ?
                    <Button className={classes.buttonDelete} variant="contained" disabled>
                        <CircularProgress size={24}/>
                            Suppression...
                    </Button>
                    :
                    <Button className={classes.buttonDelete} variant="contained" onClick={this.handleDelete}>Supprimer </Button>
                }
                    <Button className={classes.buttonModify} variant="contained" onClick={this.handleModify}>Modifier </Button>
                </Grid>
            </DialogActions>
            </>
        )
    }

}

const mapDispatchToProps = dispatch => {
    return {
      alert_nonConfirme_rdv: () => dispatch(actions_alerte.alert_nonConfirme_rdv())
    }
}
  
export default connect(null,mapDispatchToProps )(withStyles(styles)(InfoRdvModal))

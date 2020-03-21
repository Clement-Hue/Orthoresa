import React, {Component} from 'react';
import {
    Button,
    CircularProgress,
    DialogActions,
    DialogContent,
    DialogTitle,
    Grid,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Tooltip,
    Typography
} from "@material-ui/core"
import {Comment, Event, Person, Schedule, Warning} from "@material-ui/icons"
import {withStyles} from "@material-ui/core/styles";
import axiosAuth from "Components/Axios";
import moment from 'moment'
import ModifyRdvModal from "./ModifyRdv_Modal";
import {connect} from 'react-redux'
import * as actions_alerte from "Components/store/actions/alerte"

const TooltipEmail = withStyles({
    tooltip: {
        fontSize: 14,
        backgroundColor: "#cc7000",
    }
})(Tooltip);

const WarningMessage = withStyles({
    root: {
        color: "#cc7a00",
        fontWeight: "bold"
    }
})(Typography);

const WarningIcon = withStyles({
    root: {
        color: "#cc7a00"
    }
})(Warning);

const ButtonModify = withStyles({
    root: {
        backgroundColor: "#cc7000",
        borderRadius: 15,
        "&:hover": {
            backgroundColor: "#ffa333"
        }
    }
})(Button);

const ButtonDelete = withStyles({
    root: {
        backgroundColor: "#ff4d4d",
        borderRadius: 15,
        "&:disabled": {
            backgroundColor: "#ff9999",
        },
        "&:hover": {
            backgroundColor: "#ff9999",
        }
    }
})(Button);

class InfoRdvModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            rdv: {patient: {nom: "", prenom: ""},commentaire:"",confirme:false},
            heureDebut: '',
            heureFin: '',
            dateDebut: '',
            showModifyModal: false,
            loading: false,
            minutes: "",
            hours: ""
        }
    }

    /**
     * Charge le rendez-vous selectionné et set la durée du rendez-vous
     */
    load_Rendez_vous() {
        axiosAuth.get(`/ortho/rendez_vous/${this.props.rdv_id}/`)
            .then(response => {
                const rdv = response.data;
                // formatage de la durée
                let minutes = moment(rdv.fin).diff(moment(rdv.debut), "minutes");
                const hours = Math.floor(minutes / 60);
                minutes = minutes % 60;
                this.setState({
                    rdv,
                    minutes,
                    hours,
                    dateDebut: moment(rdv.debut).format('dddd DD MMMM YYYY'),
                    heureDebut: moment(rdv.debut).format('HH:mm'),
                    heureFin: moment(rdv.fin).format('HH:mm'),
                })
            }).catch(error => {
            alert("Une erreur est survenue")
        });
    }

    /**
     * Lors du clic sur le rendez-vous le modal d'info s'ouvre
     */
    handleModify = () => {
        this.setState({
            showModifyModal: true,
        })
    };

    /**
     * Supprime le rendez-vous
     */
    handleDelete = () => {
        const {rdv_id} = this.props;
        this.setState({loading: true});
        axiosAuth.delete(`/ortho/rendez_vous/${rdv_id}/supprime/`)
            .then(response => {
                this.props.delete_event(rdv_id, "rdv");
                this.props.closeModal();
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été supprimé
                const today = new Date();
                if (new Date(this.state.rdv.debut) >= today && this.state.rdv.confirme === false) {
                    this.props.newRdv_minus_one()
                }
            })
            .catch(error => {
                alert("Une erreur est survenue")
            })
    };


    componentDidMount() {
        this.load_Rendez_vous()
    }

    render() {
        const {dateDebut, heureDebut, heureFin, rdv} = this.state;
        const {minutes, hours} = this.state;
        if (this.state.showModifyModal)
            return <ModifyRdvModal  {...this.props} {...this.state}/>;
        return (
            <>
                <DialogTitle>
                    Information du rendez-vous
                </DialogTitle>
                <DialogContent dividers>
                    <List aria-label="info-rendez-vous">
                        <ListItem>
                            <ListItemIcon>
                                <Person/>
                            </ListItemIcon>
                            <ListItemText primary="Nom du patient"
                                          secondary={`${rdv.patient.prenom} ${rdv.patient.nom}`}/>
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <Event/>
                            </ListItemIcon>
                            <ListItemText primary="Jour du rendez-vous" secondary={`${dateDebut}`}/>
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <Schedule/>
                            </ListItemIcon>
                            <ListItemText primary="Durée" secondary=
                                {`${hours > 0 ? `${hours} heure(s)` : ""} ${minutes > 0 ? `${minutes} minutes` : ""} (${heureDebut} - ${heureFin})`}
                            />
                        </ListItem>
                        <ListItem hidden={rdv.commentaire === ""}>
                            <ListItemIcon>
                                <Comment/>
                            </ListItemIcon>
                            <ListItemText primary="Commentaire" secondary={`${rdv.commentaire}`}/>
                        </ListItem>
                        <ListItem hidden={rdv.confirme}>
                            <ListItemIcon>
                                <WarningIcon size={40}/>
                            </ListItemIcon>
                            <ListItemText primary={
                                <WarningMessage>
                                    Le rendez-vous n'est pas confirmé
                                </WarningMessage>
                            }
                            />
                        </ListItem>
                    </List>
                </DialogContent>
                <DialogActions>
                    <Grid container justify="space-between">
                        {this.state.loading ?
                            <ButtonDelete variant="contained" disabled>
                                <CircularProgress size={24}/>
                                Suppression...
                            </ButtonDelete>
                            :
                            <TooltipEmail arrow title={rdv.confirme ? "Un email sera envoyé au patient" : ""}
                                          placement="top">
                                <ButtonDelete variant="contained" onClick={this.handleDelete}>Supprimer </ButtonDelete>
                            </TooltipEmail>
                        }
                        <ButtonModify variant="contained" onClick={this.handleModify}>Modifier </ButtonModify>
                    </Grid>
                </DialogActions>
            </>
        )
    }

}

const mapDispatchToProps = dispatch => {
    return {
        newRdv_minus_one: () => dispatch(actions_alerte.newRdv_minus_one())
    }
};

export default connect(null, mapDispatchToProps)(InfoRdvModal)

import React, { Component } from 'react';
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
    Typography,
} from '@material-ui/core';
import {
    Comment, Event, Person, Schedule, Warning, HowToReg,
} from '@material-ui/icons';
import { withStyles } from '@material-ui/core/styles';
import moment from 'moment';
import { connect } from 'react-redux';
import axiosAuth from '#components/Axios';
import { ModifRdvModal } from '.';
import * as actions_alerte from '#actions/alerte';

const TooltipEmail = withStyles({
    tooltip: {
        fontSize: 14,
        backgroundColor: '#cc7000',
    },
})(Tooltip);

const WarningMessage = withStyles({
    root: {
        color: '#cc7a00',
        fontWeight: 'bold',
    },
})(Typography);

const WarningIcon = withStyles({
    root: {
        color: '#cc7a00',
    },
})(Warning);

const ButtonModify = withStyles({
    root: {
        backgroundColor: '#cc7000',
        borderRadius: 15,
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
})(Button);

const ButtonDelete = withStyles({
    root: {
        backgroundColor: '#ff4d4d',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#ff9999',
        },
        '&:hover': {
            backgroundColor: '#ff9999',
        },
    },
})(Button);

class InfoRdvModal extends Component {
    constructor(props) {
        super(props);
        const { rdv_data } = this.props;
        let minutes = moment(rdv_data.end).diff(moment(rdv_data.start), 'minutes');
        const hours = Math.floor(minutes / 60);
        minutes %= 60;
        this.state = {
            rdv: {
                debut: rdv_data.start,
                fin: rdv_data.end,
                id: rdv_data.id.split('-')[0],
                patient: rdv_data.title, // le title c'est le prénom et nom du patient pour un rdv
                commentaire: rdv_data.extendedProps.commentaire,
                confirme: rdv_data.extendedProps.confirme,
                pris_par: rdv_data.extendedProps.pris_par,
            },
            dateDebut: moment(rdv_data.start).format('dddd DD MMMM YYYY'),
            heureDebut: moment(rdv_data.start).format('HH:mm'),
            heureFin: moment(rdv_data.end).format('HH:mm'),
            showModifyModal: false,
            loading: false,
            minutes,
            hours,
        };
    }


    /**
     * Supprime le rendez-vous
     */
    handleDelete = () => {
        const rdv_id = this.state.rdv.id;
        this.setState({ loading: true });
        axiosAuth.delete(`/ortho/rendez_vous/${rdv_id}/supprime/`)
            .then((response) => {
                this.props.delete_event(rdv_id, 'rdv');
                this.props.closeModal();
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été supprimé
                const today = new Date();
                if (new Date(this.state.rdv.debut) >= today && this.state.rdv.confirme === false) {
                    this.props.newRdv_minus_one();
                }
            })
            .catch((error) => {
                alert('Une erreur est survenue');
            });
    };

    /**
     * Lors du clic sur modifié, ouvre le modal pour modifié le rendez-vous
     */
    handleModify = () => { this.setState({ showModifyModal: true }); };

    render() {
        const {
            dateDebut, heureDebut, heureFin, rdv,
        } = this.state;
        const { minutes, hours } = this.state;
        if (this.state.showModifyModal) return <ModifRdvModal {...this.props} {...this.state} />;
        return (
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
                            <ListItemText
                                primary="Nom du patient"
                                secondary={rdv.patient}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <Event />
                            </ListItemIcon>
                            <ListItemText primary="Jour du rendez-vous" secondary={`${dateDebut}`} />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <Schedule />
                            </ListItemIcon>
                            <ListItemText
                                primary="Durée"
                                secondary={`${hours > 0 ? `${hours} heure(s)` : ''} ${minutes > 0 ? `${minutes} minutes` : ''} (${heureDebut} - ${heureFin})`}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <HowToReg />
                            </ListItemIcon>
                            <ListItemText primary="Pris par" secondary={rdv.pris_par === 'Ortho' ? 'Vous' : 'Le patient'} />
                        </ListItem>
                        <ListItem hidden={!rdv.commentaire}>
                            <ListItemIcon>
                                <Comment />
                            </ListItemIcon>
                            <ListItemText primary="Commentaire" secondary={rdv.commentaire} />
                        </ListItem>
                        <ListItem hidden={rdv.confirme}>
                            <ListItemIcon>
                                <WarningIcon size={40} />
                            </ListItemIcon>
                            <ListItemText primary={(
                                <WarningMessage>
                                    Le rendez-vous n'est pas confirmé
                                </WarningMessage>
                            )}
                            />
                        </ListItem>

                    </List>
                </DialogContent>
                <DialogActions>
                    <Grid container justify="space-between">
                        {this.state.loading
                            ? (
                                <ButtonDelete variant="contained" disabled>
                                    <CircularProgress size={24} />
                                Suppression...
                                </ButtonDelete>
                            )
                            : (
                                <TooltipEmail
                                    arrow
                                    title={rdv.confirme || rdv.pris_par === 'Patient' ? 'Un email sera envoyé au patient' : ''}
                                    placement="top"
                                >
                                    <ButtonDelete variant="contained" onClick={this.handleDelete}>Supprimer </ButtonDelete>
                                </TooltipEmail>
                            )}
                        <ButtonModify variant="contained" onClick={this.handleModify}>Modifier </ButtonModify>
                    </Grid>
                </DialogActions>
            </>
        );
    }
}

const mapDispatchToProps = (dispatch) => ({
    newRdv_minus_one: () => dispatch(actions_alerte.newRdv_minus_one()),
});

export default connect(null, mapDispatchToProps)(InfoRdvModal);

import React, { Component } from 'react';
import PropTypes from 'prop-types';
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
import ModifRdvModal from './ModifRdv.modal';
import * as actionsAlerte from '#actions/alerte';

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
        const { rdvData } = this.props;
        let minutes = moment(rdvData.end).diff(moment(rdvData.start), 'minutes');
        const hours = Math.floor(minutes / 60);
        minutes %= 60;
        this.state = {
            rdv: {
                debut: rdvData.start,
                fin: rdvData.end,
                id: rdvData.id.split('-')[0],
                patient: rdvData.title, // le title c'est le prénom et nom du patient pour un rdv
                commentaire: rdvData.extendedProps.commentaire,
                confirme: rdvData.extendedProps.confirme,
                pris_par: rdvData.extendedProps.pris_par,
            },
            dateDebut: moment(rdvData.start).format('dddd DD MMMM YYYY'),
            heureDebut: moment(rdvData.start).format('HH:mm'),
            heureFin: moment(rdvData.end).format('HH:mm'),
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
        const { rdv } = this.state;
        const { closeModal, deleteEvent, newRdvMinusOne } = this.props;
        this.setState({ loading: true });
        axiosAuth.delete(`/ortho/rendez_vous/${rdv.id}/supprime/`)
            .then(() => {
                deleteEvent({ id: rdv.id }, 'rdv');
                closeModal();
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été supprimé
                const today = new Date();
                if (new Date(rdv.debut) >= today && rdv.confirme === false) {
                    newRdvMinusOne();
                }
            })
            .catch(() => {
                alert('Une erreur est survenue');
            });
    };

    /**
     * Lors du clic sur modifié, ouvre le modal pour modifié le rendez-vous
     */
    handleModify = () => { this.setState({ showModifyModal: true }); };

    render() {
        const {
            dateDebut, heureDebut, heureFin, rdv, loading, showModifyModal,
            minutes, hours,
        } = this.state;
        const { updateEvent, closeModal } = this.props;
        if (showModifyModal) {
            return (
                <ModifRdvModal
                    rdv={rdv}
                    updateEvent={updateEvent}
                    closeModal={closeModal}
                    heureDebut={heureDebut}
                    heureFin={heureFin}
                />
            );
        }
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
                        {loading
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
    newRdvMinusOne: () => dispatch(actionsAlerte.newRdvMinusOne()),
});

InfoRdvModal.propTypes = {
    rdvData: PropTypes.objectOf(PropTypes.object).isRequired,
    newRdvMinusOne: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    updateEvent: PropTypes.func.isRequired,
    deleteEvent: PropTypes.func.isRequired,
};


export default connect(null, mapDispatchToProps)(InfoRdvModal);

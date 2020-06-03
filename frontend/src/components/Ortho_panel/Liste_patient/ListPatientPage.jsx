import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
    Container,
} from '@material-ui/core';
import { connect } from 'react-redux';
import moment from 'moment';
import durationFormat from 'moment-duration-format';
import axiosAuth from '#components/Axios';
import AddPatientContainer from './AddPatient';
import { Feedback, ConfirmDialog } from '#components/share';
import { ListPatientActive, ListPatientNonActive } from './Liste';
import * as actionsAlerte from '#actions/alerte';
import { handleError } from '#components/share/helper';

durationFormat(moment);

class ListPatientPage extends Component {
    constructor() {
        super();
        this.state = {
            listPatient: [],
            activatedPatientId: -1,
            loading: false,
            successChange: false,
            showConfirme: false,
            refused: false,
            patientId: -1,
            errors: [],
        };
        this.changePatientPseudo = this.changePatientPseudo.bind(this);
        this.deletePatient = this.deletePatient.bind(this);
        this.handleDeletePatient = this.handleDeletePatient.bind(this);
        this.activePatient = this.activePatient.bind(this);
        this.changePatientRdvDuration = this.changePatientRdvDuration.bind(this);
    }


    /**
     * Load la liste des patient et indique la page a été refresh
     */
    componentDidMount() {
        this.getListPatient();
    }

    /**
     * Récupére les changements de messages du socket
     */
    componentDidUpdate(prevProps) {
        const { socketMessage } = this.props;
        if (prevProps.socketMessage !== socketMessage) {
            this.socketListener(socketMessage);
        }
    }


    getEventHandler(event) {
        if (event === 'NEW_PATIENT') {
            return this.addPatient;
        }
        return null;
    }

    /**
     * Liste de tous les patient (actif ou non) que possède l'orthophoniste
     */
    getListPatient() {
        axiosAuth.get('/ortho/patient/')
            .then((response) => {
                this.setState({
                    listPatient: response.data,
                });
            });
    }

    /**
     * Ajoute un patient à la liste
     * @param {object} newPatient: information du patient dans un object
     */
    addPatient = ({ patient }) => {
        this.setState((state) => {
            const listPatient = [...state.listPatient, patient];
            return {
                listPatient,
            };
        });
    };


    handleCloseAlert = (event, reason) => {
        if (reason === 'clickaway') return;
        this.setState({
            successChange: false,
            errors: [],
        });
    };

    handleCloseConfirme = () => {
        this.setState({ showConfirme: false });
    };

    /**
     *  Met à jour les informations du patient de l'ortho (table patient)
     * @param {} data: data a envoyé
     * @param {*} patientId: id du patient
     */
    updatePatient(data, patientId) {
        axiosAuth.put(`/ortho/patient/${patientId}/update/`, data)
            .then(() => {
                this.setState((state) => {
                    const listPatient = [...state.listPatient];
                    const index = listPatient.findIndex((pat) => pat.id === patientId);
                    if (data.pseudo) listPatient[index].pseudo = data.pseudo;
                    return {
                        listPatient,
                        successChange: true,
                    };
                });
            })
            .catch((error) => {
                const { errors } = handleError(error);
                this.setState({ errors });
            });
    }

    /**
     * Change le peudo d'un patient
     * @param {obj} value: nouveau psuedo
     * @param {*} patientId: id du patient
     */
    changePatientPseudo(value, patientId) {
        this.updatePatient({ pseudo: value }, Number(patientId));
    }

    /**
     * Change la durée de rendez-vous d'un patient donnée
     * @param {int} patientId: id du patient à changer la durée de rendez-vous
     * @param {object} e:
     */
    changePatientRdvDuration(patientId, e, value) {
        const rdvDuration = moment.duration(value, 'minutes').format('HH:mm:ss');
        this.updatePatient({ rdv_duration: rdvDuration }, patientId);
    }

    /**
     * Ouvre le dialog de confirmation et met à jour le state patientId
     * @param {int} patientId : id du patient
     * @param {bool} refused : permet de savoir si l'ortho a refusé ou supprimé un patient
     */
    handleDeletePatient(patientId, refused) {
        this.setState({
            patientId,
            refused,
            showConfirme: true,
        });
    }

    /**
     * Supprime un patient lorsqu'on a cliqué sur supprimé, et met à jour la liste des patient
     * affiché.
     * Demande à l'orthophoniste confirmation avant suppresion
     * @param {int} patientId: id du patient à supprimé
     * @param {bool} refused: permet de savoir si le patient a été supprimé ou refusé
     */
    deletePatient() {
        const { patientId, refused, listPatient } = this.state;
        const { newPatientMinusOne } = this.props;
        this.handleCloseConfirme();
        axiosAuth.delete(`/ortho/patient/${patientId}/supprime/`)
            .then(() => {
                // Suppression du patient de la liste des patient
                const index = listPatient.findIndex((patient) => patient.id === patientId);
                this.setState((state) => {
                    const list = [...state.listPatient];
                    list.splice(index, 1);
                    return {
                        listPatient: list,
                    };
                });
                if (refused === true) {
                    // Met à jour l'indicateur dans le menu
                    newPatientMinusOne();
                }
            })
            .catch(() => {
                alert('Impossible de supprimer ce patient');
            });
    }


    /**
     * Active le patient lorsqu'on a cliqué sur le bouton activé et met à jour la liste des
     * patient affiché, émet l'action nonActive_patient_diminish pour
     * mettre à jour l'icone "Nouveau"
     * à côté de l'onglet "liste des patients"
     * @param {int} patientId: id du patient à activer
     */
    activePatient(patientId) {
        const { listPatient } = this.state;
        const { newPatientMinusOne } = this.props;
        this.setState({
            activatedPatientId: patientId,
            loading: true,
        });
        axiosAuth.put(`/ortho/patient/${patientId}/activation/`)
            .then(() => {
                const index = listPatient.findIndex((patient) => patient.id === patientId);
                this.setState((state) => {
                    const list = [...state.listPatient];
                    list[index].is_active = true;
                    return {
                        listPatient: list,
                    };
                });
                // Met à jour l'indicateur dans le menu
                newPatientMinusOne();
            })
            .catch(() => {
                this.setState({
                    loading: false,
                });
                alert("Impossible d'activer ce patient");
            });
    }

    /**
     * Met à jour la page en tant réel via les messages du socket
     * @param {object} socketMessage
     */
    socketListener(socketMessage) {
        const { event } = socketMessage;
        const handler = this.getEventHandler(event);
        if (!handler) return null;
        return handler(socketMessage);
    }

    render() {
        const {
            successChange, errors, showConfirme, refused, listPatient,
            loading, activatedPatientId,
        } = this.state;
        return (
            <>
                <ConfirmDialog
                    show={showConfirme}
                    title={`Êtes-vous sûr de vouloir ${refused ? 'refuser' : 'supprimer'} ce patient ? `}
                    buttonText={refused ? 'Refuser' : 'Supprimer'}
                    handleConfirme={this.deletePatient}
                    handleClose={this.handleCloseConfirme}
                >
                    Ce patient sera définitivement supprimé
                </ConfirmDialog>
                <Container maxWidth="sm">
                    <Feedback
                        show={successChange}
                        errors={errors}
                        handleClose={this.handleCloseAlert}
                    />
                    <AddPatientContainer addPatient={this.addPatient} />
                    <ListPatientNonActive
                        listPatient={listPatient}
                        handleDeletePatient={this.handleDeletePatient}
                        activePatient={this.activePatient}
                        loading={loading}
                        activatedPatientId={activatedPatientId}
                    />
                    <ListPatientActive
                        listPatient={listPatient}
                        changePatientPseudo={this.changePatientPseudo}
                        handleDeletePatient={this.handleDeletePatient}
                        changePatientRdvDuration={this.changePatientRdvDuration}
                    />
                </Container>
            </>
        );
    }
}


const mapStateToProps = (state) => ({
    socketMessage: state.alerteReducer.socketMessage,
});


const mapDispatchToProps = (dispatch) => ({
    newPatientMinusOne: () => dispatch(actionsAlerte.newPatientMinusOne()),
});

ListPatientPage.propTypes = {
    newPatientMinusOne: PropTypes.func.isRequired,
    socketMessage: PropTypes.shape({
        event: PropTypes.string,
        debut: PropTypes,
        patient: PropTypes.objectOf(PropTypes.string),
        confirme: PropTypes.bool,
    }),
};

ListPatientPage.defaultProps = {
    socketMessage: null,
};

export default connect(mapStateToProps, mapDispatchToProps)(ListPatientPage);

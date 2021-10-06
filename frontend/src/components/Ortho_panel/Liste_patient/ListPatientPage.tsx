import React, { Component } from 'react';
import { Container } from '@material-ui/core';
import { connect } from 'react-redux';
import moment from 'moment';
import 'moment-duration-format';
import { ThunkDispatch } from 'redux-thunk';
import { bindActionCreators } from 'redux';
import * as api from '#api';
import AddPatientContainer from './AddPatient';
import { Feedback, ConfirmDialog } from '#components/share';
import { ListPatientActive, ListPatientNonActive } from './Liste';
import * as actionsAlerte from '#actions/alerte';
import {
    SocketPatientData, SocketEvent, ValidatedDetailsPatientData, PatientData, SocketRdvData,
} from '#types';
import { formatServError } from '#helpers';
import { AppState } from '#components/store/store';
import { AppActions } from '#components/store/types/actions';

class ListPatientPage extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            listPatient: [],
            activatedPatientId: -1,
            loading: false,
            successChange: false,
            showConfirme: false,
            refused: false,
            patientId: -1,
            errors: undefined,
        };
        this.changePatientPseudo = this.changePatientPseudo.bind(this);
        this.deletePatient = this.deletePatient.bind(this);
        this.handleDeletePatient = this.handleDeletePatient.bind(this);
        this.activePatient = this.activePatient.bind(this);
        this.changePatientRdvDuration = this.changePatientRdvDuration.bind(this);
        this.addPatient = this.addPatient.bind(this);
        this.updatePatient = this.updatePatient.bind(this);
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
    componentDidUpdate(prevProps: Props) {
        const { socketMessage } = this.props;
        if (socketMessage && prevProps.socketMessage !== socketMessage) {
            this.socketListener(socketMessage as SocketPatientData);
        }
    }

    getEventHandler(event: SocketEvent) {
        if (event === 'NEW_PATIENT') return this.addPatient;
        return null;
    }

    /**
     * Liste de tous les patient (actif ou non) que possède l'orthophoniste
     */
    async getListPatient() {
        const listPatient = await api.getPatients();
        this.setState({ listPatient });
    }

    handleCloseAlert = (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => {
        if (reason === 'clickaway') return;
        this.setState({ successChange: false, errors: undefined });
    };

    /**
     * Ferme le dialogue de confirmation de suppression
     */
    handleCloseConfirme = () => {
        this.setState({ showConfirme: false });
    };

    /**
     * Ajoute un patient à la liste
     * @param {object} newPatient: information du patient dans un object
     */
    addPatient({ patient } : {patient: PatientData}) {
        this.setState((state) => {
            const listPatient = [...state.listPatient, patient];
            return { listPatient };
        });
    }

    /**
     *  Met à jour les informations du patient de l'ortho (table patient)
     * @param data: data a envoyé
     * @param patientId: id du patient
     */
    async updatePatient({ pseudo, rdvDuration }: ValidatedDetailsPatientData, patientId: number) {
        try {
            await api.updatePatient(patientId, { pseudo, rdvDuration }, { partial: true });
            this.setState((state) => {
                const listPatient = [...state.listPatient];
                const index = listPatient.findIndex((pat) => pat.id === patientId);
                if (pseudo) listPatient[index].pseudo = pseudo;
                return { listPatient, successChange: true };
            });
        } catch (err) {
            this.setState({ errors: formatServError(err) });
        }
    }

    /**
     * Change le peudo d'un patient
     * @param value: nouveau psuedo
     * @param patientId: id du patient
     */
    changePatientPseudo(value: string, patientId: string) {
        this.updatePatient({ pseudo: value }, Number(patientId));
    }

    /**
     * Change la durée de rendez-vous d'un patient donnée
     * @param patientId: id du patient à changer la durée de rendez-vous
     * @param e:
     */
    changePatientRdvDuration(patientId: number, e: React.ChangeEvent<{}>, value: number) {
        const rdvDuration = moment.duration(value, 'minutes').format('HH:mm:ss');
        this.updatePatient({ rdvDuration }, patientId);
    }

    /**
     * Ouvre le dialog de confirmation et met à jour le state patientId
     * @param patientId : id du patient
     * @param refused : permet de savoir si l'ortho a refusé ou supprimé un patient
     */
    handleDeletePatient(patientId: number, refused: boolean) {
        this.setState({ patientId, refused, showConfirme: true });
    }

    /**
     * Supprime un patient lorsqu'on a cliqué sur supprimé, et met à jour la liste des patient
     * affiché.
     * Demande à l'orthophoniste confirmation avant suppresion
     */
    async deletePatient() {
        const { patientId, refused, listPatient } = this.state;
        const { newPatientMinusOne } = this.props;
        this.handleCloseConfirme();
        await api.deletePatient(patientId);
        // Suppression du patient de la liste des patient
        const index = listPatient.findIndex((patient) => patient.id === patientId);
        this.setState((state) => {
            const list = [...state.listPatient];
            list.splice(index, 1);
            return { listPatient: list };
        });
        // Met à jour l'indicateur dans le menu
        if (refused === true) newPatientMinusOne();
    }

    /**
     * Active le patient lorsqu'on a cliqué sur le bouton activé et met à jour la liste des
     * patient affiché, émet l'action newPatientMinusOne pour * mettre à jour l'icone "Nouveau
     * patient" dans le menu.
     * @param patientId: id du patient à activer
     */
    async activePatient(patientId: number) {
        const { listPatient } = this.state;
        const { newPatientMinusOne } = this.props;
        this.setState({ activatedPatientId: patientId, loading: true });
        try {
            await api.activePatient(patientId);
            const index = listPatient.findIndex((patient) => patient.id === patientId);
            this.setState((state) => {
                const list = [...state.listPatient];
                list[index].isActive = true;
                return { listPatient: list };
            });
            // Met à jour l'indicateur dans le menu
            newPatientMinusOne();
        } catch (err) {
            this.setState({ loading: false, errors: formatServError(err) });
        }
    }

    /**
     * Met à jour la page en tant réel via les messages du socket
     * @param {object} socketMessage
     */
    socketListener(socketMessage: SocketPatientData) {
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
                <Feedback
                    show={successChange}
                    errors={errors}
                    handleClose={this.handleCloseAlert}
                />
                <ConfirmDialog
                    show={showConfirme}
                    title={`Êtes-vous sûr de vouloir ${refused ? 'refuser' : 'supprimer'} ce patient ? `}
                    buttonText={refused ? 'Refuser' : 'Supprimer'}
                    handleConfirm={this.deletePatient}
                    handleClose={this.handleCloseConfirme}
                >
                    Ce patient sera définitivement supprimé
                </ConfirmDialog>
                <Container maxWidth="sm">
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

const mapStateToProps = (state: AppState) => ({
    socketMessage: state.alerteReducer.socketMessage,
});

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    newPatientMinusOne: bindActionCreators(actionsAlerte.newPatientMinusOne, dispatch),
});

interface Props {
    newPatientMinusOne: Function,
    socketMessage?: SocketRdvData | SocketPatientData,
}

interface State {
    listPatient: PatientData[],
    activatedPatientId: number,
    loading: boolean,
    successChange: boolean,
    showConfirme: boolean
    refused: boolean
    patientId: number,
    errors?: {[key:string]: string | undefined},
}

export default connect(mapStateToProps, mapDispatchToProps)(ListPatientPage);

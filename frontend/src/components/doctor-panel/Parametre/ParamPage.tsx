import React, { Component } from 'react';
import {
    Day, ErrorParams, ChangeEvent, Horaire,
} from 'types';
import * as api from 'api';
import { formatServError } from 'helper';
import { SnackbarCloseReason } from '@mui/material';
import Param from './Param';
import { Feedback } from '#share';

class ParamPage extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            days: [],
            changement: false,
            successMessage: false,
            nbOpenWeek: 0,
            errors: undefined,
        };
        this.handleInputSwitch = this.handleInputSwitch.bind(this);
        this.handleInputHoraire = this.handleInputHoraire.bind(this);
        this.updateParams = this.updateParams.bind(this);
    }

    /**
     * Charge les paramètres de l'ortho connecté au chargement de la page
     */
    componentDidMount() {
        this.getParametre();
    }

    /**
     * Fetch du serveur les paramètres courant de l'ortho connecté
     */
    async getParametre() {
        const { days, nbOpenWeek } = await api.getDoctorSetting();
        this.setState({ days, nbOpenWeek });
    }

    /**
     * Met à jour le state nbOpenWeek lorsque l'ortho modifie la plage
     * d'ouverture des renez -vous
     */
    handleNbOpenWeek = (event: ChangeEvent) => {
        this.setState({ nbOpenWeek: Number(event.target.value), changement: true });
    };

    /**
     * Permet de fermer le snackbar qui pop quand les modifications ont été
     * effectuées
     */
    handleCloseAlert = (
        event: Event | React.SyntheticEvent<any, Event>,
        reason:SnackbarCloseReason,
    ) => {
        if (reason === 'clickaway') return;
        this.setState({ successMessage: false, errors: undefined });
    };

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     * @param {int} jourId: id du jour modifié
     * @param horaire: permet de savoir quelle horaires a été modifié
     * @param {object} e: event
     */
    handleInputHoraire(jourId: number, horaire: Horaire, e: ChangeEvent) {
        e.preventDefault();
        const { days } = this.state;
        const jour = days.find((j) => j.id === jourId);
        if (!jour) throw new Error('Jour invalide');
        if (horaire === Horaire.DEBUT_JOUR) jour.start = e.target.value;
        else if (horaire === Horaire.DEBUT_PAUSE_MIDI) jour.startBreak = e.target.value;
        else if (horaire === Horaire.FIN_PAUSE_MIDI) jour.endBreak = e.target.value;
        else if (horaire === Horaire.FIN_JOUR) jour.end = e.target.value;
        this.setState({ days, changement: true });
    }

    /**
     * Met à jour les day-off de l'ortho
     * @param {int} jourId: id du jour à activer ou désactiver
     * @param  {object} e : event
     */
    handleInputSwitch(jourId: number, e: React.ChangeEvent<HTMLInputElement>) {
        const { days } = this.state;
        const jour = days.find((day) => day.id === jourId);
        if (jour) jour.activate = e.target.checked;
        this.setState({ days, changement: true });
    }

    /**
     * Modifications des paramètres effectuées à envoyer au serveur
     */
    async updateParams() {
        try {
            const { days, nbOpenWeek } = this.state;
            await api.updateDoctorSetting({ days, nbOpenWeek });
            this.setState({ errors: undefined, successMessage: true, changement: false });
        } catch (err) {
            this.setState({ errors: formatServError(err) });
        }
    }

    render() {
        const {
            days, changement, errors, successMessage, nbOpenWeek,
        } = this.state;
        return (
            <>
                <Feedback
                    errors={errors}
                    show={successMessage}
                    handleClose={this.handleCloseAlert}
                />
                <Param
                    handleSubmit={this.updateParams}
                    jours={days}
                    errors={errors}
                    handleNbOpenWeek={this.handleNbOpenWeek}
                    handleInputSwitch={this.handleInputSwitch}
                    handleInputHoraire={this.handleInputHoraire}
                    disabled={changement}
                    nbOpenWeek={nbOpenWeek}
                />
            </>
        );
    }
}

interface State {
    days: Day[],
    changement: boolean,
    errors?: ErrorParams,
    successMessage: boolean,
    nbOpenWeek: number,
}

export default ParamPage;

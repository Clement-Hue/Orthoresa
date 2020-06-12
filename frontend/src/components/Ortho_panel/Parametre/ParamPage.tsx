import React, { Component } from 'react';
import Param from './Param';
import * as api from '#api';
import { Feedback } from '#share';
import { formatServError } from '#helper';
import {
    ValidatedParamData, Jour, ErrorParams, ChangeEvent,
} from '#interfaces';

class ParamPage extends Component<null, State> {
    constructor(props: null) {
        super(props);
        this.state = {
            jours: [],
            changement: false,
            successMessage: false,
            nbOpenWeek: 0,
            errors: undefined,
        };
        this.handleInputSwitch = this.handleInputSwitch.bind(this);
        this.handleInputHoraire = this.handleInputHoraire.bind(this);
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
        const { jours, nbOpenWeek } = await api.getParam();
        this.setState({ jours, nbOpenWeek });
    }

    /**
     * Prépare les datas à envoyer au serveur
     */
    handleSubmit = () => {
        const { jours, nbOpenWeek } = this.state;
        this.updateParams({ jours, nbOpenWeek });
    }

    /**
     * Met à jour le state nb_semaineOuverte_rdv lorsque l'ortho modifie la plage
     * d'ouverture des renez -vous
     */
    handleNbOpenWeek = (event: ChangeEvent) => {
        this.setState({ nbOpenWeek: Number(event.target.value), changement: true });
    }

    /**
     * Permet de fermer le snackbar qui pop quand les modifications ont été
     * effectuées
     */
    handleCloseAlert = (event: React.SyntheticEvent<any, Event>, reason:string) => {
        if (reason === 'clickaway') return;
        this.setState({ successMessage: false, errors: undefined });
    }

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     * @param {int} jourId: id du jour modifié
     * @param {str} horaireName: permet de savoir quelle horaires a été modifié
     * @param {object} e: event
     */
    handleInputHoraire(jourId: number, horaireName: string, e: ChangeEvent) {
        e.preventDefault();
        const { jours } = this.state;
        const jour = jours.find((j) => j.id === jourId);
        if (!jour) throw new Error('Jour invalide');
        if (horaireName === 'deubtJour') jour.debutJour = e.target.value;
        else if (horaireName === 'debutPauseMidi') jour.debutPauseMidi = e.target.value;
        else if (horaireName === 'finPauseMidi') jour.finPauseMidi = e.target.value;
        else if (horaireName === 'finJour') jour.finJour = e.target.value;
        this.setState({ jours, changement: true });
    }

    /**
     * Met à jour les day-off de l'ortho
     * @param {int} jourId: id du jour à activer ou désactiver
     * @param  {object} e : event
     */
    handleInputSwitch(jourId: number, e: React.ChangeEvent<HTMLInputElement>) {
        const { jours } = this.state;
        const jour = jours.find((day) => day.id === jourId);
        if (jour) jour.jourOnOff = e.target.checked;
        this.setState({ jours, changement: true });
    }

    /**
     * Modifications des paramètres effectuées à envoyer au serveur
     * @param {object} data: data à put au serveur
     */
    async updateParams(data: ValidatedParamData) {
        try {
            await api.updateParam(data);
            this.setState({ errors: undefined, successMessage: true, changement: false });
        } catch (err) {
            console.log('err', err.response);
            this.setState({ errors: formatServError(err) });
        }
    }

    render() {
        const {
            jours, changement, errors, successMessage, nbOpenWeek,
        } = this.state;
        return (
            <>
                <Feedback
                    errors={errors}
                    show={successMessage}
                    handleClose={this.handleCloseAlert}
                />
                <Param
                    handleSubmit={this.handleSubmit}
                    jours={jours}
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
    jours: Jour[],
    changement: boolean,
    errors?: ErrorParams,
    successMessage: boolean,
    nbOpenWeek: number,
}

export default ParamPage;

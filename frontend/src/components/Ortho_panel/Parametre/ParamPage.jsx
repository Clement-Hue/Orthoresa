import React, { Component } from 'react';
import Param from './Param';
import axiosAuth from '#components/Axios';
import { Feedback } from '#components/share';

class ParamPage extends Component {
    constructor() {
        super();
        this.state = {
            jours: [],
            changement: false,
            successMessage: false,
            nbOpenWeeks: 0,
            errors: [],
            errorIndicator: {},
        };
        this.handleInputCheckbox = this.handleInputCheckbox.bind(this);
        this.handleInputHoraireChange = this.handleInputHoraireChange.bind(this);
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
    getParametre() {
        axiosAuth.get('/ortho/parametre/')
            .then((response) => {
                const { data } = response;
                const jours = [];
                jours.push(data.lundi);
                jours.push(data.mardi);
                jours.push(data.mercredi);
                jours.push(data.jeudi);
                jours.push(data.vendredi);
                jours.push(data.samedi);
                this.setState({
                    jours,
                    nbOpenWeeks: data.nb_semaineOuverte_rdv,
                });
            })
            .catch(() => {
                alert('Erreur de chargement des paramètres');
            });
    }


    /**
     * Prépare les datas à envoyer au serveur
     */
    handleSubmit = () => {
        const { jours, nbOpenWeeks } = this.state;
        const data = {
            lundi: jours[0],
            mardi: jours[1],
            mercredi: jours[2],
            jeudi: jours[3],
            vendredi: jours[4],
            samedi: jours[5],
            nb_semaineOuverte_rdv: nbOpenWeeks,
        };
        this.updateParametre(data);
    }

    /**
     * Met à jour le state nb_semaineOuverte_rdv lorsque l'ortho modifie la plage
     * d'ouverture des renez -vous
     */
    handleSelectSemaine = (event) => {
        this.setState({
            nbOpenWeeks: event.target.value,
            changement: true,
        });
    }

    /**
     * Permet de fermer le snackbar qui pop quand les modifications ont été
     * effectuées
     */
    handleCloseAlert = (event, reason) => {
        if (reason === 'clickaway') return;
        this.setState({
            successMessage: false,
            errors: [],
        });
    }

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     * @param {int} jourId: id du jour modifié
     * @param {str} horaireName: permet de savoir quelle horaires a été modifié
     * @param {object} e: event
     */
    handleInputHoraireChange(jourId, horaireName, e) {
        e.preventDefault();
        const { jours } = this.state;
        const jour = jours.find((j) => j.id === jourId);
        switch (horaireName) {
        case 'debut_jour':
            jour.debut_jour = e.target.value;
            break;
        case 'debutPause_midi':
            jour.debutPause_midi = e.target.value;
            break;
        case 'finPause_midi':
            jour.finPause_midi = e.target.value;
            break;
        case 'fin_jour':
            jour.fin_jour = e.target.value;
            break;
        default: break;
        }
        this.setState({
            jours,
            changement: true,
        });
    }

    /**
     * Met à jour les day-off de l'ortho
     * @param {int} jourId: id du jour à activer ou désactiver
     * @param  {object} e : event
     */
    handleInputCheckbox(jourId, e) {
        const { jours } = this.state;
        jours.find((jour) => jour.id === jourId).jourOnOff = e.target.checked;
        this.setState({
            jours,
            changement: true,
        });
    }

    /**
     * Modifications des paramètres effectuées à envoyer au serveur
     * @param {object} data: data à put au serveur
     */
    updateParametre(data) {
        axiosAuth.put('/ortho/parametre/update/', data)
            .then(() => {
                this.setState({
                    errors: [],
                    errorIndicator: {},
                    successMessage: true,
                    changement: false,
                });
            })
            .catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const listErrors = error.response.data.errors;
                listErrors.forEach((err) => {
                    errors.push(err.message);
                    errorIndicator[err.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                });
            });
    }

    render() {
        const {
            jours, changement, errors, successMessage, errorIndicator, nbOpenWeeks,
        } = this.state;
        return (
            <>
                <Feedback
                    errors={errors}
                    show={successMessage}
                    handleClose={this.handleCloseAlert}
                />
                <Param
                    handleCloseAlert={this.handleCloseAlert}
                    handleSubmit={this.handleSubmit}
                    jours={jours}
                    errors={errors}
                    errorIndicator={errorIndicator}
                    handleSelectSemaine={this.handleSelectSemaine}
                    handleInputCheckbox={this.handleInputCheckbox}
                    handleInputHoraireChange={this.handleInputHoraireChange}
                    changement={changement}
                    nbOpenWeeks={nbOpenWeeks}
                    successMessage={successMessage}
                />
            </>
        );
    }
}


export default ParamPage;

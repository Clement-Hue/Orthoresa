import React, { Component } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import axiosAuth from '#components/Axios';
import AbsenceForm from '../share/AbsenceForm';


class AddAbsence extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: props.dateDebut,
            heureDebut: props.heureDebut,
            dateFin: props.dateFin,
            heureFin: props.heureFin,
            raison: '',
            errors: [],
            errorIndicator: { date: false, debut: false, fin: false },
        };
        this.handleSubmit = this.handleSubmit.bind(this);
    }


    /**
     * Enregistre l'absence lorsqu'on appuie sur Entré
     */
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleSubmit();
        }
    };


    /**
     * @param  {} e
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
        });
    };

    /**
     * Gére l'envoie du formulaire, émet une erreur si le début est après la fin ou
     * créer les datas a envoyer ensuite à la base de déonne
     */
    handleSubmit() {
        const {
            dateDebut, dateFin, heureDebut, heureFin, raison,
        } = this.state;
        const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
        const endDateTime = moment(`${dateFin} ${heureFin}`).toDate();
        const errors = [];
        const errorIndicator = {};
        if (startDateTime >= endDateTime) {
            errors.push('Veuillez saisir des dates correctes');
            errorIndicator.date = true;
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = { debut: startDateTime, fin: endDateTime, raison };
            this.createAbsence(data);
        }
    }

    /**
     * Créer une absence dans la base de donnée ou émet une erreur en cas de chevauchement
     * @param  {} data: donnée à envoyé à la Base de donnée
     */
    createAbsence(data) {
        const { newEvent, closeModal } = this.props;
        axiosAuth.post('/ortho/absence/create/', data)
            .then((response) => {
                const newAbs = response.data;
                newEvent(newAbs, 'abs');
                closeModal();
            }).catch((error) => {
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
            dateDebut, heureDebut, dateFin, heureFin, raison,
        } = this.state;
        const { errors, errorIndicator } = this.state;
        return (
            <AbsenceForm
                type="add"
                dateDebut={dateDebut}
                dateFin={dateFin}
                heureFin={heureFin}
                heureDebut={heureDebut}
                errors={errors}
                errorIndicator={errorIndicator}
                raison={raison}
                handleInputChange={this.handleInputChange}
                handleKeyPress={this.handleKeyPress}
                handleSubmit={this.handleSubmit}
            />
        );
    }
}

AddAbsence.propTypes = {
    closeModal: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    dateDebut: PropTypes.string.isRequired,
    dateFin: PropTypes.string.isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};


export default (AddAbsence);

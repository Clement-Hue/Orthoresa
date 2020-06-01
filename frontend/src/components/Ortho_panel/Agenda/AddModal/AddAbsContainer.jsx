import React, { Component } from 'react';
import PropTypes from 'prop-types';
import axiosAuth from '#components/Axios';
import AbsenceForm from '../share/AbsenceForm';
import { absValidator, handleError } from '#components/share/helper';


class AddAbsContainer extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: props.dateDebut,
            heureDebut: props.heureDebut,
            dateFin: props.dateFin,
            heureFin: props.heureFin,
            raison: '',
            errors: [],
            errorIndicator: {},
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
                const { errors, errorIndicator } = handleError(error);
                this.setState({ errors, errorIndicator });
            });
    }

    handleSubmit() {
        absValidator(this.state, (validateData) => {
            this.createAbsence(validateData);
        }, (err) => {
            const { errors, errorIndicator } = err;
            this.setState({ errors, errorIndicator });
        });
    }

    render() {
        const {
            dateDebut, heureDebut, dateFin, heureFin, raison, errors, errorIndicator,
        } = this.state;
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

AddAbsContainer.propTypes = {
    closeModal: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    dateDebut: PropTypes.string.isRequired,
    dateFin: PropTypes.string.isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};


export default AddAbsContainer;

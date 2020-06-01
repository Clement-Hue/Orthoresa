import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    Fab,
} from '@material-ui/core';
import {
    PersonAdd,
} from '@material-ui/icons';
import AddPatient from './AddPatient';
import axiosAuth from '#components/Axios';

const styles = () => ({
    iconAdd: {
        backgroundColor: '#77b300',
        '&:hover': {
            backgroundColor: '#99e600',
        },
    },
});

class AddPatientContainer extends Component {
    constructor(props) {
        super(props);
        this.state = {
            show: false,
            loading: false,
            errors: [],
            errorIndicator: { email: false, nom: false, prenom: false },
            email: '',
            nom: '',
            prenom: '',
            numeroTel: '',
        };
    }


    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si tous les champs obligatoires
     * sont remplis et créer les data a envoyé
     */
    handleSubmit = () => {
        const {
            nom, prenom, email, numeroTel,
        } = this.state;
        const errors = [];
        const errorIndicator = {};
        if (nom === '') {
            errorIndicator.nom = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (email === '') {
            errorIndicator.email = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (prenom === '') {
            errorIndicator.prenom = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = {
                nom, prenom, email, numero_tel: numeroTel,
            };
            this.addPatient(data);
        }
    };


    /**
     * Ajoute le patient lorsqu'on appuie sur Entré
     */
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleSubmit();
        }
    };


    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     * @param  {} e
     */
    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
        });
    };

    handleOpen = () => {
        this.setState({ show: true });
    };

    /**
     * Renitialise tout lorsque l'on quitte le modal
     */
    handleClose = () => {
        this.setState({
            show: false,
            errors: [],
            errorIndicator: { email: false, nom: false, prenom: false },
            email: '',
            nom: '',
            prenom: '',
            numeroTel: '',
        });
    };


    /**
     * Ajout un patietn dans la Base de donnée avec un mot de passe généré ou émet
     *  un erreur en cas d'adresse mail déjà utilisé
     * @param {*} nom: nom de l'utilisateur
     * @param {*} prenom: prénom de l'utilisateur
     * @param {*} email: email de l'utilisateur
     * @param {*} numeroTel numéro de téléphone de l'utilisateur (facultatif)
     */
    addPatient(data) {
        const { addPatient } = this.props;
        this.setState({ loading: true });
        axiosAuth.post('/ortho/patient/create/', data)
            .then((response) => {
                // Met à jour la liste des patients
                const patient = { ...response.data };
                addPatient({ patient });
                this.handleClose();
                this.setState({
                    loading: false,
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
                    loading: false,
                });
            });
    }

    render() {
        const {
            errors, errorIndicator, show, loading,
        } = this.state;
        const { classes } = this.props;
        return (
            <>
                <Fab variant="extended" className={classes.iconAdd} onClick={this.handleOpen} aria-label="add-patient">
                    <PersonAdd />
                </Fab>
                <AddPatient
                    loading={loading}
                    show={show}
                    errors={errors}
                    errorIndicator={errorIndicator}
                    handleInputChange={this.handleInputChange}
                    handleClose={this.handleClose}
                    handleKeyPress={this.handleKeyPress}
                    handleSubmit={this.handleSubmit}
                />
            </>
        );
    }
}

AddPatientContainer.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    addPatient: PropTypes.func.isRequired,
};

export default withStyles(styles)(AddPatientContainer);

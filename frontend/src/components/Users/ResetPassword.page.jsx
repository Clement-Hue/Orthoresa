import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
    Container, Button, FormControl, Input, InputLabel,
    InputAdornment, Typography,
} from '@material-ui/core';
import { Lock } from '@material-ui/icons';
import { Alert } from '@material-ui/lab';
import axios from 'axios';


class ResetPasswordPage extends Component {
    constructor() {
        super();
        this.state = {
            errors: [],
            errorIndicator: {},
            resetPasswordSucceeded: false,
            newPassword: '',
            passwordConfirmed: '',
        };
    }

    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si les mots de passe
     * coincide, si tous les champs ont été remplis et prépare les data a envoyé
     * au serveur
     */
    handleNewPassword = () => {
        const { newPassword, passwordConfirmed } = this.state;
        const { match } = this.props;
        const errors = [];
        const errorIndicator = {};
        if (newPassword !== passwordConfirmed) {
            errors.push('Les mots de passe ne correspondent pas');
            errorIndicator.newPassword = true;
        } else if (newPassword === '' || passwordConfirmed === '') {
            errors.push('Veuillez remplir tous champs');
            errorIndicator.newPassword = true;
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = {
                password: newPassword,
                uid: match.params.uid,
                token: match.params.token,
            };
            this.sendNewPassword(data);
        }
    };

    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleNewPassword(event);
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

    /**
     * Message affiché si le changement de mot de passe s'est bien passé
     */
    successMessage = () => (
        <Container maxWidth="xs">
            Votre mot de passe a bien été changé, vous pouvez à présent vous connecter
        </Container>
    );

    /**
     * Envoie au serveur le nouveau mot de passe. Emet un message en cas d'erreur renvoyé
     * par le serveur
     * @param {object} data
     */
    sendNewPassword(data) {
        axios.post('/auth/reset_password/', data)
            .then(() => {
                this.setState({
                    resetPasswordSucceeded: true,
                });
            })
            .catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const listErrors = error.response.data.errors;
                console.log(listErrors);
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
        const { errors, errorIndicator, resetPasswordSucceeded } = this.state;
        if (resetPasswordSucceeded) return (<this.successMessage />);
        return (
            <Container onKeyPress={this.handleKeyPress} maxWidth="xs">
                <Typography variant="h6"> Changement de mot de passe  </Typography>
                <form noValidate>
                    {errors.map((error) => (
                        <Alert severity="error" variant="filled" key={error}>{error}</Alert>
                    ))}
                    <FormControl fullWidth margin="normal" error={errorIndicator.newPassword}>
                        <InputLabel htmlFor="password-input">Mot de passe</InputLabel>
                        <Input
                            name="newPassword"
                            placeholder="Entrez votre mot de passe"
                            type="password"
                            id="password-input"
                            onChange={this.handleInputChange}
                            startAdornment={(
                                <InputAdornment position="start">
                                    <Lock />
                                </InputAdornment>
                            )}
                        />
                    </FormControl>
                    <FormControl fullWidth margin="normal" error={errorIndicator.newPassword}>
                        <InputLabel htmlFor="password-confirm-input">Confirmez votre mot de passe</InputLabel>
                        <Input
                            name="passwordConfirmed"
                            placeholder="Confirmez votre mot de passe"
                            type="password"
                            id="password-confirm-input"
                            onChange={this.handleInputChange}
                            startAdornment={(
                                <InputAdornment position="start">
                                    <Lock />
                                </InputAdornment>
                            )}
                        />
                    </FormControl>
                </form>
                <Button color="primary" variant="contained" onClick={this.handleNewPassword}>
                    Enregistrer
                </Button>
            </Container>
        );
    }
}

ResetPasswordPage.propTypes = {
    match: PropTypes.shape({
        params: PropTypes.object,
    }).isRequired,
};

export default ResetPasswordPage;

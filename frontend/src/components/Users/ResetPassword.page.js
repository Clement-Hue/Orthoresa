import React, { Component } from 'react';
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
            resetPassword_reussi: false,
            new_password: '',
            password_confirm: '',
        };
    }

    /**
     * Envoie au serveur le nouveau mot de passe. Emet un message en cas d'erreur renvoyé
     * par le serveur
     * @param {object} data
     */
    sendNewPassword(data) {
        axios.post('/auth/reset_password/', data)
            .then((response) => {
                this.setState({
                    resetPassword_reussi: true,
                });
            })
            .catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const list_errors = error.response.data.errors;
                console.log(list_errors);
                list_errors.forEach((error) => {
                    errors.push(error.message);
                    errorIndicator[error.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                });
            });
    }

    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si les mots de passe
     * coincide, si tous les champs ont été remplis et prépare les data a envoyé
     * au serveur
     */
    handleNewPassword = (e) => {
        const errors = [];
        const errorIndicator = {};
        if (this.state.new_password !== this.state.password_confirm) {
            errors.push('Les mots de passe ne correspondent pas');
            errorIndicator.new_password = true;
        } else if (this.state.new_password === '' || this.state.password_confirm === '') {
            errors.push('Veuillez remplir tous champs');
            errorIndicator.new_password = true;
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
            return;
        }
        const data = {
            password: this.state.new_password,
            uid: this.props.match.params.uid,
            token: this.props.match.params.token,
        };
        this.sendNewPassword(data);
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


    render() {
        const { errors, errorIndicator } = this.state;
        if (this.state.resetPassword_reussi) return (<this.successMessage />);
        return (
            <Container maxWidth="xs">
                <Typography variant="h6"> Changement de mot de passe  </Typography>
                <form onKeyPress={this.handleKeyPress} noValidate>
                    {errors.map((error) => (
                        <Alert severity="error" variant="filled" key={error}>{error}</Alert>
                    ))}
                    <FormControl fullWidth margin="normal" error={errorIndicator.new_password}>
                        <InputLabel htmlFor="password-input">Mot de passe</InputLabel>
                        <Input
                            name="new_password"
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
                    <FormControl fullWidth margin="normal" error={errorIndicator.new_password}>
                        <InputLabel htmlFor="password-confirm-input">Confirmez votre mot de passe</InputLabel>
                        <Input
                            name="password_confirm"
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

export default ResetPasswordPage;

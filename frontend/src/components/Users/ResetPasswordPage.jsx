import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
    Container, Typography,
} from '@material-ui/core';
import * as api from '#api';
import { ButtonNormal } from '#components/share/Buttons';
import { PasswordForm } from '#components/share';
import { handleError } from '#components/share/helper';


class ResetPasswordPage extends Component {
    constructor() {
        super();
        this.state = {
            errors: [],
            errorIndicator: {},
            resetPasswordSucceeded: false,
            newPassword: '',
            confirmPassword: '',
        };
        this.handleNewPassword = this.handleNewPassword.bind(this);
    }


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
     * Traite le formulaire avant l'envoie au serveur, vérifie si les mots de passe
     * coincide, si tous les champs ont été remplis et prépare les data a envoyé
     * au serveur
     */
    handleNewPassword() {
        const { newPassword, confirmPassword } = this.state;
        const { match } = this.props;
        const errors = [];
        const errorIndicator = {};
        if (newPassword !== confirmPassword) {
            errors.push('Les mots de passe ne correspondent pas');
            errorIndicator.new_password = true;
        } else if (newPassword === '' || confirmPassword === '') {
            errors.push('Veuillez remplir tous champs');
            errorIndicator.new_password = true;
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
    }

    /**
     * Envoie au serveur le nouveau mot de passe. Emet un message en cas d'erreur renvoyé
     * par le serveur
     * @param {object} data
     */
    sendNewPassword(data) {
        api.resetPassword(data)
            .then(() => {
                this.setState({
                    resetPasswordSucceeded: true,
                });
            })
            .catch((error) => {
                const { errorIndicator, errors } = handleError(error);
                this.setState({ errorIndicator, errors });
            });
    }


    render() {
        const { errors, errorIndicator, resetPasswordSucceeded } = this.state;
        if (resetPasswordSucceeded) return (<this.successMessage />);
        return (
            <Container onKeyPress={this.handleKeyPress} maxWidth="xs">
                <Typography variant="h6"> Changement de mot de passe  </Typography>
                <PasswordForm
                    handleInputChange={this.handleInputChange}
                    errors={errors}
                    errorIndicator={errorIndicator}
                    fields={['newPassword', 'confirmPassword']}
                />
                <ButtonNormal onClick={this.handleNewPassword}>
                    Enregistrer
                </ButtonNormal>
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

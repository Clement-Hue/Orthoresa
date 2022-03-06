import React, { Component } from 'react';
import {
    Container, Typography,
} from '@material-ui/core';
import { RouteComponentProps } from 'react-router-dom';
import * as api from '#api';
import { PasswordForm, ButtonNormal } from '#share';
import {
    ChangeEvent, ErrorUser, ResetPasswordData, PasswordField,
} from '#types';
import { validateUser, formatServError } from '#helpers';

class ResetPasswordPage extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            errors: undefined,
            resetPasswordSucceeded: false,
            password: '',
            confirmPassword: '',
        };
        this.handleNewPassword = this.handleNewPassword.bind(this);
    }

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     * @param  {} e
     */
    handleInputChange = (e: ChangeEvent) => {
        e.preventDefault();
        this.setState<any>({ [e.target.name]: e.target.value });
    };

    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si les mots de passe
     * coincide, si tous les champs ont été remplis et prépare les data a envoyé
     * au serveur
     */
    handleNewPassword(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const { password, confirmPassword } = this.state;
        const { match } = this.props;
        const { err, data } = validateUser({
            password, confirmPassword, firstname: '', lastname: '', email: '',
        });
        if (err) this.setState({ errors: err });
        else if (data) {
            this.sendNewPassword({ password, token: match.params.token });
        }
    }

    /**
     * Envoie au serveur le nouveau mot de passe. Emet un message en cas d'erreur renvoyé
     * par le serveur
     * @param {object} data
     */
    async sendNewPassword(data: ResetPasswordData) {
        try {
            await api.resetPassword(data);
            this.setState({ resetPasswordSucceeded: true });
        } catch (err) {
            this.setState({ errors: formatServError(err) });
        }
    }

    render() {
        const { errors, resetPasswordSucceeded } = this.state;
        return (
            resetPasswordSucceeded ? (
                <Container maxWidth="xs">
                    Votre mot de passe a bien été changé, vous pouvez à présent vous connecter
                </Container>
            ) : (
                <Container maxWidth="xs">
                    <Typography variant="h6"> Changement de mot de passe  </Typography>
                    <form noValidate onSubmit={this.handleNewPassword}>
                        <PasswordForm
                            handleInputChange={this.handleInputChange}
                            errors={errors}
                            fields={[PasswordField.PASSWORD, PasswordField.CONFIRM_PASSWORD]}
                        />
                        <ButtonNormal>
                            Enregistrer
                        </ButtonNormal>
                    </form>
                </Container>
            )
        );
    }
}

interface State {
    errors?: ErrorUser,
    resetPasswordSucceeded: boolean,
    password: string,
    confirmPassword: string,
}

interface Props extends RouteComponentProps<{uid: string, token: string}>{ }

export default ResetPasswordPage;

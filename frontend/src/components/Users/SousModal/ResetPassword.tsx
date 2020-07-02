import React, { Component } from 'react';
import {
    CircularProgress, DialogActions, DialogContent, DialogTitle, TextField,
} from '@material-ui/core';
import { withStyles, Theme } from '@material-ui/core/styles';
import * as api from '#api';
import { ChangeEvent, ErrorUser } from '#types';
import { ButtonNormal } from '#share';
import { formatServError, validateUser } from '#helpers';

const styles = (theme: Theme) => ({
    spinnerModal: {
        display: 'flex',
        justifyContent: 'center',
        padding: theme.spacing(8),
    },
});

enum Item {
    FORM = 'form',
    LOADING = 'loading',
    SUCCESS_MESSAGE = 'successMessage',
}

class ResetPassword extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            email: '',
            errors: undefined,
            item: Item.FORM,
        };
        this.handleResetPassword = this.handleResetPassword.bind(this);
        this.resetPasswordForm = this.resetPasswordForm.bind(this);
        this.successMessage = this.successMessage.bind(this);
        this.resetPassword = this.resetPassword.bind(this);
    }

    componentDidMount() {
        const { hiddenTab } = this.props;
        hiddenTab();
    }


    /**
     * @param  {} e
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputChange = (e: ChangeEvent) => {
        e.preventDefault();
        this.setState<any>({ [e.target.name]: e.target.value });
    };

    /**
     * Vérifie le formulaire de reset password.
     * Emet une erreur si le champ est envoyé vide
     */
    handleResetPassword(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const { email } = this.state;
        const { err, data } = validateUser({ email });
        if (err) this.setState({ errors: err });
        else if (data?.email) this.resetPassword(data.email);
    }

    /**
     * Envoie l'adresse mail au serveur
     * Affiche message d'erreur si l'adresse mail est non trouvé ou autre problème
     * Affiche le message de succé si tout c'est bien passé
     * @param {*} data: adresse mail a envoyé au serveur
     */
    async resetPassword(email: string) {
        this.setState({ item: Item.LOADING });
        try {
            await api.initResetPassword({ email });
            this.setState({ item: Item.SUCCESS_MESSAGE });
        } catch (err) {
            console.log('err.response', err.response);
            this.setState({ errors: formatServError(err), item: Item.FORM });
        }
    }

    /**
     * Message affiché si l'adresse mail existe et qu'aucun problème n'est survenue
     */
    successMessage() {
        const { handleClose } = this.props;
        return (
            <>
                <DialogContent dividers>
                    Un email a été envoyé à votre adresse mail pour rénitialiser votre mot de passe
                </DialogContent>
                <DialogActions>
                    <ButtonNormal onClick={handleClose}>
                        Fermer
                    </ButtonNormal>
                </DialogActions>
            </>
        );
    }

    /**
     * Formulaire pour rénitialiser le mot de passe.
     * Demande l'adresse mail de l'utilisateur.
     */
    resetPasswordForm() {
        const { errors } = this.state;
        return (
            <form noValidate onSubmit={this.handleResetPassword}>
                <DialogContent dividers>
                    <TextField
                        fullWidth
                        type="email"
                        id="email-input"
                        label="Veuillez saisir votre adresse email"
                        name="email"
                        placeholder="Entrez votre adresse email"
                        error={!!errors?.email}
                        onChange={this.handleInputChange}
                        helperText={errors?.email}
                    />
                </DialogContent>
                <DialogActions>
                    <ButtonNormal>
                        Envoyer
                    </ButtonNormal>
                </DialogActions>
            </form>
        );
    }


    /**
     * Affiche le formulaire par défault
     * Spinner de loading lors de la requéte au serveur
     * Message de succé si l'adresse mail a été trouvé
     */
    render() {
        const { item } = this.state;
        const { classes } = this.props;
        return (
            <>
                <DialogTitle>
                    Récupération de mot de passe
                </DialogTitle>
                {
                    {
                        [Item.FORM]: <this.resetPasswordForm />,
                        [Item.SUCCESS_MESSAGE]: <this.successMessage />,
                        [Item.LOADING]: (
                            <DialogContent className={classes.spinnerModal}>
                                <CircularProgress />
                            </DialogContent>),
                    }[item]
                }
            </>
        );
    }
}


interface State {
    email: string,
    errors?: ErrorUser,
    item: Item,
}

interface Props {
    hiddenTab: () => void,
    handleClose: () => void,
    classes: { [key:string]: string },
}

export default withStyles(styles)(ResetPassword);

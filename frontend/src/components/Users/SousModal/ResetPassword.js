import React, { Component } from 'react';
import {
    Button,
    CircularProgress,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    Input,
    InputLabel,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import axios from 'axios';
import Alert from '@material-ui/lab/Alert';

const styles = (theme) => ({
    spinnerModal: {
        display: 'flex',
        justifyContent: 'center',
        padding: theme.spacing(8),
    },
    button: {
        backgroundColor: '#cc7000',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#FF8C00',
        },
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
});

class ResetPassword extends Component {
    constructor() {
        super();
        this.state = {
            email: '',
            errors: [],
            errorIndicator: { email: false },
            item: 'form',
        };
    }


    /**
     * Envoie l'adresse mail au serveur
     * Affiche message d'erreur si l'adresse mail est non trouvé ou autre problème
     * Affiche le message de succé si tout c'est bien passé
     * @param {*} data: adresse mail a envoyé au serveur
     */
    resetPassword(data) {
        this.setState({ item: 'loading' });
        axios.post('/auth/initiate_reset_password/', data)
            .then((response) => {
                this.setState({
                    item: 'successMessage',
                });
            })
            .catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const list_errors = error.response.data.errors;
                list_errors.forEach((error) => {
                    errors.push(error.message);
                    errorIndicator[error.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                    item: 'form',
                });
            });
    }

    /**
     * Vérifie le formulaire de reset password.
     * Emet une erreur si le champ est envoyé vide
     */
    handleResetPassword = (e) => {
        const errors = [];
        const errorIndicator = {};
        const data = { email: this.state.email };
        if (this.state.email === '') {
            errors.push('Veuillez saisir une adresse mail');
            errorIndicator.email = true;
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
            return;
        }
        this.resetPassword(data);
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

    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleResetPassword(event);
        }
    };


    /**
     * Permet de switch l'affichage:
     * Affiche le formulaire par défault
     * Spinner de loading lors de la requéte au serveur
     * Message de succé si l'adresse mail a été trouvé
     * @param item: item à afficher
     */
    switchAffichage = ({ item }) => (
        <>
            {
                {
                    form: <this.resetPasswordForm />,
                    successMessage: <this.successMessage />,
                    loading: <DialogContent
                        className={this.props.classes.spinnerModal}
                    >
                        <CircularProgress />
,
                             </DialogContent>,
                }[item]
            }
        </>
    );

    /**
     * Message affiché si l'adresse mail existe et qu'aucun problème n'est survenue
     */
    successMessage = () => {
        const { classes } = this.props;
        return (
            <>
                <DialogContent dividers>
                    Un email a été envoyé à votre adresse mail pour rénitialiser votre mot de passe
                </DialogContent>
                <DialogActions>
                    <Button className={classes.button} variant="contained" onClick={this.props.handleClose}>
                        Fermer
                    </Button>
                </DialogActions>
            </>
        );
    };

    /**
     * Formulaire pour rénitialiser le mot de passe.
     * Demande l'adresse mail de l'utilisateur.
     */
    resetPasswordForm = () => {
        const { errors, errorIndicator, email } = this.state;
        const { classes } = this.props;
        return (
            <>
                <DialogContent onKeyPress={this.handleKeyPress} dividers>
                    <form noValidate>
                        {errors.map((error) => (
                            <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                        ))}
                        <FormControl fullWidth error={errorIndicator.email}>
                            <InputLabel htmlFor="email-input">Veuillez saisir votre adresse email</InputLabel>
                            <Input
                                name="email"
                                autoFocus
                                value={email}
                                placeholder="Entrez votre adresse email"
                                type="email"
                                id="email-input"
                                onChange={this.handleInputChange}
                            />
                        </FormControl>
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button className={classes.button} variant="contained" onClick={this.handleResetPassword}>
                        Envoyer
                    </Button>
                </DialogActions>
            </>
        );
    };

    componentDidMount() {
        this.props.hidenTab();
    }

    render() {
        const { item } = this.state;
        return (
            <>
                <DialogTitle>
                    Récupération de mot de passe
                </DialogTitle>
                <this.switchAffichage item={item} />
            </>
        );
    }
}

export default withStyles(styles)(ResetPassword);

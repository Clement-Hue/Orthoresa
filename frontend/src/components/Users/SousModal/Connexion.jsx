import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import {
    Button,
    CircularProgress,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    FormControl,
    Input,
    InputAdornment,
    InputLabel,
} from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';
import { AccountCircle, Lock, Mail } from '@material-ui/icons';
import routes from '#components/Routes';
import * as actionsAuth from '#actions/auth';

const styles = () => ({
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
    dialogActions: {
        justifyContent: 'center',
    },
});


class Connexion extends Component {
    constructor() {
        super();
        this.state = {
            email: '',
            password: '',
            errors: [],
            errorIndicator: {},
        };
    }

    /**
     * Vérifie le formulaire, si tous les champs on été saisie et connecte l'utilisateur
     * @param  {} e
     */
    handleSubmit = () => {
        const { email, password } = this.state;
        const errors = [];
        const errorIndicator = {};
        if (email === '') {
            errorIndicator.email = true;
            if (errors.length === 0) errors.push('Veuillez saisir tous les champs');
        }
        if (password === '') {
            errorIndicator.password = true;
            if (errors.length === 0) errors.push('Veuillez saisir tous les champs');
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else this.connectUser();
    };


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
     * Connecte l'utilisateur
     */
    connectUser() {
        const { authLogin, history } = this.props;
        const { email, password } = this.state;
        authLogin(email, password)
            .then((response) => {
                if (response.data.isOrtho) history.push(routes.orthoPanel.agenda);
                else history.push(routes.rendezVous);
            })
            .catch((error) => {
                const errors = [];
                const errorIndicator = {};
                const listErrors = error.response?.data?.errors || [];
                listErrors.forEach((err) => {
                    errorIndicator[err.field] = true;
                    if (errors.length === 0) {
                        errors.push(err.message);
                    }
                });
                this.setState({
                    errors,
                    errorIndicator,
                });
            });
    }

    render() {
        const { errors, errorIndicator } = this.state;
        const {
            classes, handleClose, showModal, loading,
        } = this.props;
        return (
            <>
                <DialogTitle id="dialog-title" onClose={handleClose}>
                    <AccountCircle style={{ fontSize: 40 }} />
                        Connexion
                </DialogTitle>
                <DialogContent onKeyPress={this.handleKeyPress} dividers>
                    {errors.map((error) => (
                        <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                    ))}
                    <form noValidate>
                        <FormControl fullWidth error={errorIndicator.email}>
                            <InputLabel htmlFor="email-input">Adresse email</InputLabel>
                            <Input
                                name="email"
                                placeholder="Entrez votre adresse email"
                                type="email"
                                autoFocus
                                id="email-input"
                                onChange={this.handleInputChange}
                                startAdornment={(
                                    <InputAdornment position="start">
                                        <Mail />
                                    </InputAdornment>
                                )}
                            />
                        </FormControl>

                        <FormControl fullWidth error={errorIndicator.password}>
                            <InputLabel htmlFor="password-input">Mot de passe</InputLabel>
                            <Input
                                name="password"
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
                        <DialogContentText>
                            Mot de passe oublié ?
                            <Button
                                onClick={() => showModal('resetPassword')}
                            >
                            cliquez ici
                            </Button>
                        </DialogContentText>
                    </form>
                </DialogContent>

                <DialogActions className={classes.dialogActions}>
                    {loading ? (
                        <Button variant="contained" disabled className={classes.button}>
                            <CircularProgress size={24} />
                            Chargement...
                        </Button>
                    ) : (
                        <Button variant="contained" className={classes.button} onClick={this.handleSubmit}>
                            Connexion
                        </Button>
                    )}
                </DialogActions>
            </>
        );
    }
}


const mapStateToProps = (state) => ({
    isAuthenticated: state.authReducer.isAuthenticated,
    loading: state.authReducer.loading,
    error: state.authReducer.error,
});

const mapDispatchToProps = (dispatch) => ({
    authLogin: (email, password) => dispatch(actionsAuth.authLogin(email, password)),
});

Connexion.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    loading: PropTypes.bool.isRequired,
    showModal: PropTypes.func.isRequired,
    handleClose: PropTypes.func.isRequired,
    authLogin: PropTypes.func.isRequired,
    history: PropTypes.objectOf(PropTypes.any).isRequired,
    error: PropTypes.shape({
        response: PropTypes.object,
    }),
};
Connexion.defaultProps = {
    error: null,
};


export default withRouter(connect(mapStateToProps, mapDispatchToProps)(withStyles(styles,
    { withTheme: true })(Connexion)));

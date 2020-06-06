import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import {
    Button,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from '@material-ui/core';
import { AccountCircle } from '@material-ui/icons';
import { ButtonNormal } from '#components/share/Buttons';
import { UserForm } from '#components/share';
import { handleError } from '#components/share/helper';
import routes from '#components/Routes';
import * as actionsAuth from '#actions/auth';

const styles = () => ({
    dialogActions: {
        justifyContent: 'center',
    },
    accountIcon: {
        fontSize: 40,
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
                const { errors, errorIndicator } = handleError(error);
                this.setState({ errors, errorIndicator });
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
                    <AccountCircle className={classes.accountIcon} />
                        Connexion
                </DialogTitle>
                <DialogContent onKeyPress={this.handleKeyPress} dividers>
                    <UserForm
                        fields={['email', 'password']}
                        errors={errors}
                        errorIndicator={errorIndicator}
                        handleInputChange={this.handleInputChange}
                    />
                    <DialogContentText>
                        Mot de passe oublié ?
                        <Button
                            onClick={() => showModal('resetPassword')}
                        >
                        cliquez ici
                        </Button>
                    </DialogContentText>
                </DialogContent>

                <DialogActions className={classes.dialogActions}>
                    <ButtonNormal onClick={this.handleSubmit} loading={loading}>
                        Connexion
                    </ButtonNormal>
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

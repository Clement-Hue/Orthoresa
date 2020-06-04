import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import * as actionsAuth from '#actions/auth';
import routes from '#components/Routes';
import { handleError } from '#components/share/helper';
import * as api from '#api/user';
import TabContainer from './TabContainer';

class ComptePage extends Component {
    constructor() {
        super();
        this.state = {
            user: {}, // permet de reset les valeurs par défault en cas d'erreur
            errors: [],
            errorIndicator: {},
            successMessage: false,
            tabValue: 0,
            oldPassword: '',
            newPassword: '',
            confirmPassword: '',
        };
        this.updateUserData = this.updateUserData.bind(this);
        this.handleDeleteCompte = this.handleDeleteCompte.bind(this);
    }

    componentDidMount() {
        this.getUserData();
    }

    /**
     * Charge du serveur les informations personnelles de l'utilisateur
     */
    getUserData() {
        api.getUserData()
            .then((response) => {
                const user = response.data;
                this.setState({
                    user,
                });
            });
    }

    /**
     * Passse d'un tab à un autre
     * @param event
     * @param {int} tabValue: numéro du tab selectionné
     */
    handleTabChange = (event, tabValue) => {
        this.setState({
            tabValue,
            errorIndicator: {},
            oldPassword: '',
            newPassword: '',
            confirmPassword: '',
        });
    };


    /**
     * Ferme le snackBar
     * @param event
     * @param reason
     */
    handleCloseAlert = (event, reason) => {
        if (reason === 'clickaway') return;
        this.setState({
            successMessage: false,
            errors: [],
        });
    };

    /**
     * @param  {} e
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputUserChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
        });
    };


    /**
     * Vérfie que l'ancien mot de passe est bon, si oui, change le mot
     * de passe de l'utilisateur
     */
    handleChangePassword = () => {
        const { newPassword, confirmPassword, oldPassword } = this.state;
        const errors = [];
        const errorIndicator = {};
        if (newPassword === '') {
            errorIndicator.new_password = true;
            if (errors.length === 0) errors.push('Veuillez saisir tous les champs');
        }
        if (oldPassword === '') {
            errorIndicator.old_password = true;
            if (errors.length === 0) errors.push('Veuillez saisir tous les champs');
        }
        if (newPassword !== confirmPassword) {
            errorIndicator.new_password = true;
            errors.push('Les mots de passe ne correspondent pas');
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = {
                oldPassword,
                newPassword,
            };
            this.changePassword(data);
        }
    };


    handleDeleteCompte() {
        api.deleteCompte()
            .then(() => {
                const { logout, history } = this.props;
                logout();
                history.push(routes.home);
            });
    }

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone
     * @param {str} value: valeur du champ qui a été changé
     */
    updateUserData(value, fieldname) {
        const { user } = this.state;
        const data = {
            nom: user.nom,
            prenom: user.prenom,
            email: user.email,
            numeroTel: user.numero_tel,
        };
        data[fieldname] = value;
        api.updateUser(data)
            .then((res) => {
                this.setState({
                    successMessage: true,
                    errors: [],
                    user: res.data,
                });
            })
            .catch((error) => {
                const { errors } = handleError(error);
                this.setState({
                    errors,
                });
            });
    }

    /**
     * Envoie au serveur le nouveau et ancine mot de passe afin de le changer
     * @param {object} data
     */
    changePassword(data) {
        api.changePassword(data)
            .then(() => {
                this.setState({
                    successMessage: true,
                    errors: [],
                    errorIndicator: {},
                });
            })
            .catch((error) => {
                const { errors, errorIndicator } = handleError(error);
                this.setState({ errors, errorIndicator });
            });
    }

    render() {
        const {
            tabValue, errorIndicator, errors, successMessage, user,
        } = this.state;
        return (
            <TabContainer
                handleTabChange={this.handleTabChange}
                handleInputChange={this.handleInputUserChange}
                handleChangePassword={this.handleChangePassword}
                updateUserData={this.updateUserData}
                handleCloseAlert={this.handleCloseAlert}
                handleDeleteCompte={this.handleDeleteCompte}
                tabValue={tabValue}
                errors={errors}
                errorIndicator={errorIndicator}
                successMessage={successMessage}
                user={user}
            />
        );
    }
}

const mapDispatchToProps = (dispatch) => ({
    logout: () => dispatch(actionsAuth.logout()),
});

ComptePage.propTypes = {
    logout: PropTypes.func.isRequired,
    history: PropTypes.objectOf(PropTypes.any).isRequired,
};

// withRouter pour l'history
export default withRouter((connect(null, mapDispatchToProps))(ComptePage));

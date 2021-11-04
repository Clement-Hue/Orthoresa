import React, { Component } from 'react';
import { ThunkDispatch } from 'redux-thunk';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { withRouter, RouteComponentProps } from 'react-router-dom';
import * as actionsAuth from '#actions/auth';
import routes from '#components/Routes';
import * as api from '#api';
import TabContainer from './TabContainer';
import { formatServError, validateUser } from '#components/helpers';
import { ChangeEvent, UserData, ErrorUser } from '#components/types';
import { AppActions } from '#components/store/types/actions';

class ComptePage extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            user: undefined, // permet de reset les valeurs par défault en cas d'erreur
            errors: undefined,
            successMessage: false,
            tabValue: 0,
            oldPassword: '',
            password: '',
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
    async getUserData() {
        const user = await api.getUserData();
        this.setState({ user });
    }

    /**
     * Passse d'un tab à un autre
     * @param event
     * @param tabValue: numéro du tab selectionné
     */
    handleTabChange = (event: React.ChangeEvent<{}>, tabValue: number) => {
        this.setState({
            tabValue,
            errors: undefined,
            oldPassword: '',
            password: '',
            confirmPassword: '',
        });
    };

    /**
     * Ferme le snackBar
     */
    handleCloseAlert = (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => {
        if (reason === 'clickaway') return;
        this.setState({ successMessage: false, errors: undefined });
    };

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputUserChange = (e: ChangeEvent) => {
        e.preventDefault();
        this.setState<any>({ [e.target.name]: e.target.value });
    };

    /**
     * Vérfie que l'ancien mot de passe est bon, si oui, change le mot
     * de passe de l'utilisateur
     */
    handleChangePassword = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const { password, confirmPassword, oldPassword } = this.state;
        const { err, data } = validateUser({ password, confirmPassword, oldPassword });
        if (err) this.setState({ errors: err });
        else if (data?.oldPassword && data?.password) {
            this.changePassword(data.oldPassword, data.password);
        }
    };

    async handleDeleteCompte() {
        await api.deleteCompte();
        const { logout, history } = this.props;
        logout();
        history.push(routes.home);
    }

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone
     * @param {str} value: valeur du champ qui a été changé
     */
    async updateUserData(value: string, fieldname: string) {
        const { user } = this.state;
        const data: any = { ...user };
        data[fieldname] = value;
        try {
            const userData = await api.updateUser(data);
            this.setState({
                successMessage: true,
                errors: undefined,
                user: userData,
            });
        } catch (err) {
            this.setState({ errors: formatServError(err) });
        }
    }

    /**
     * Envoie au serveur le nouveau et ancine mot de passe afin de le changer
     */
    async changePassword(oldPassword: string, password: string) {
        try {
            await api.changePassword({ oldPassword, password });
            this.setState({ successMessage: true, errors: undefined });
        } catch (err) {
            this.setState({ errors: formatServError(err) });
        }
    }

    render() {
        const {
            tabValue, errors, successMessage, user,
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
                successMessage={successMessage}
                user={user}
            />
        );
    }
}

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    logout: bindActionCreators(actionsAuth.logout, dispatch),
});

interface State {
    user?: UserData,
    errors?: ErrorUser,
    successMessage: boolean,
    tabValue: number,
    oldPassword: string,
    password: string
    confirmPassword: string,
}

interface Props extends RouteComponentProps {
    logout: () => void,
}

// withRouter pour l'history
export default withRouter((connect(null, mapDispatchToProps))(ComptePage));

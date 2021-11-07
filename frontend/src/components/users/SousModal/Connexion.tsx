import React, { Component } from 'react';
import { withRouter, RouteComponentProps } from 'react-router-dom';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import {
    Button, DialogActions, DialogContent, DialogContentText, DialogTitle,
} from '@material-ui/core';
import { AccountCircle } from '@material-ui/icons';
import { ThunkDispatch } from 'redux-thunk';
import { ButtonNormal } from '#components/share/Buttons';
import { UserForm } from '#components/share';
import routes from '#components/Routes';
import * as actionsAuth from '#actions/auth';
import { AppState } from '#components/store/store';
import { ErrorUser, ChangeEvent, UserField } from '#types';
import { validateUser, formatServError } from '#helpers';
import { AppActions } from '#components/store/types/actions';
import { ConnexionModal } from '../ConnexionContainer';

const styles = () => ({
    dialogActions: {
        justifyContent: 'center',
    },
    accountIcon: {
        fontSize: 40,
    },
});

class Connexion extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            email: '',
            password: '',
            errors: undefined,
        };
    }

    /**
     * Vérifie le formulaire, si tous les champs on été saisie et connecte l'utilisateur
     * @param  {} e
     */
    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const { email, password } = this.state;
        const { err, data } = validateUser({
            email, password,
        });
        if (err) this.setState({ errors: err });
        else if (data) this.connectUser();
    };

    /**
     * @param  {} e
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputChange = (e: ChangeEvent) => {
        e.preventDefault();
        this.setState<any>({
            [e.target.name]: e.target.value,
        });
    };

    /**
     * Connecte l'utilisateur
     */
    async connectUser() {
        const { authLogin, history } = this.props;
        const { email, password } = this.state;
        try {
            const isOrtho = await authLogin(email, password);
            if (isOrtho) history.push(routes.orthoPanel.agenda);
            else history.push(routes.rendezVous);
        } catch (err) {
            this.setState({ errors: formatServError(err) });
        }
    }

    render() {
        const { errors } = this.state;
        const {
            classes, showModal, loading,
        } = this.props;
        return (
            <>
                <DialogTitle id="dialog-title">
                    <AccountCircle className={classes.accountIcon} />
                    Connexion
                </DialogTitle>
                <form noValidate onSubmit={this.handleSubmit}>
                    <DialogContent dividers>
                        <UserForm
                            fields={[UserField.EMAIL, UserField.PASSWORD]}
                            errors={errors}
                            handleInputChange={this.handleInputChange}
                        />
                        <DialogContentText>
                            Mot de passe oublié ?
                            <Button
                                onClick={() => showModal(ConnexionModal.RESET_PASSWORD)}
                            >
                                cliquez ici
                            </Button>
                        </DialogContentText>
                    </DialogContent>

                    <DialogActions className={classes.dialogActions}>
                        <ButtonNormal loading={loading}>
                            Connexion
                        </ButtonNormal>
                    </DialogActions>
                </form>
            </>
        );
    }
}

const mapStateToProps = (state: AppState) => ({
    isAuthenticated: state.authReducer.isAuthenticated,
    loading: state.authReducer.loading,
    error: state.authReducer.error,
});

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    authLogin: (email: string, password: string) => dispatch(
        actionsAuth.authLogin(email, password),
    ),
});

interface State {
    email: string
    password: string
    errors?: ErrorUser,
}

interface Props extends RouteComponentProps {
    authLogin: (email: string, password: string) => Promise<unknown>,
    showModal: (modalName: ConnexionModal) => void,
    classes: { [key:string]: string },
    loading: boolean,
}

export default withRouter(
    connect(mapStateToProps, mapDispatchToProps)(withStyles(styles)(Connexion)),
);

import React, { Component, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { CircularProgress } from '@material-ui/core';
import { withSnackbar } from 'notistack';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import moment from 'moment';
import NavDrawer from '#components/Header';
import Footer from '#components/Footer';
import {
    HomePage, NotFoundPage, CguPage, ConfidentialitePage, MentionLegalPage,
} from './Autres';
import { ResetPasswordPage } from '#components/Users';
import routes from '#components/Routes';
import * as actionsAuth from '#actions/auth';
import * as actionsAlerte from '#actions/alerte';


// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./Ortho_panel/Agenda/AgendaPage'));
const listePatientPage = lazy(() => import('./Ortho_panel/Liste_patient/ListPatientPage'));
const ParametrePage = lazy(() => import('./Ortho_panel/Parametre/ParamPage'));
const ListeRdvPage = lazy(() => import('./Patient/ListRdvPage'));
const ComptePage = lazy(() => import('./Users/Compte/ComptePage'));

class App extends Component {
    constructor() {
        super();
        this.state = {
            isRefreshing: false,
        };
        this.RdvCreateNotif = this.RdvCreateNotif.bind(this);
        this.RdvCancelNotif = this.RdvCancelNotif.bind(this);
        this.NewPatientNotif = this.NewPatientNotif.bind(this);
    }

    /**
     * Auto-connect au rafraichissement de page.
     */
    async componentDidMount() {
        const { autoLogin } = this.props;
        this.setState({ isRefreshing: true });
        try {
            await autoLogin();
            this.setState({ isRefreshing: false });
        } catch (err) {
            this.setState({ isRefreshing: false });
        }
    }

    /**
     * Récupére les changements de messages envoyé par le socket
     */
    componentDidUpdate(prevProps) {
        const { socketMessage } = this.props;
        if (prevProps.socketMessage !== socketMessage) {
            this.socketListener(socketMessage);
        }
    }


    getNotifier(event) {
        if (event === 'RDV_CANCELED') return this.RdvCancelNotif;
        if (event === 'RDV_CREATED') return this.RdvCreateNotif;
        if (event === 'NEW_PATIENT') return this.NewPatientNotif;
        return null;
    }

    /**
     * Route pour les utilisateurs authentifié
     */
    AuthenticateRoute = ({ component: Componenent, path }) => {
        const { isAuthenticated } = this.props;
        return (
            <Route
                path={path}
                render={() => (
                    isAuthenticated === true
                        ? <Componenent />
                        : <NotFoundPage />
                )}
            />
        );
    };

    /**
     * Route pour les utilisateurs authentifié et orthophoniste
     */
    OrthoRoute = ({ component: Componenent, path }) => {
        const { isAuthenticated, isOrtho } = this.props;
        return (
            <Route
                path={path}
                render={() => (
                    (isAuthenticated && isOrtho)
                        ? <Componenent />
                        : <NotFoundPage />
                )}
            />
        );
    };

    /**
     * Spinner de chargement des pages
     */
    loadingPage = () => (
        <div className="d-flex py-5 justify-content-center"><CircularProgress /></div>
    );

    /**
     * Envoie une notifier si il y'a un nouveau rendez-vous ou un nouveau patient.
     * Et met à jour les indicateurs.
     * @param {*} socketMessage: message envoyé par le socket
     */
    socketListener(socketMessage) {
        const { event } = socketMessage;
        const notifier = this.getNotifier(event);
        if (!notifier) return null;
        return notifier(socketMessage);
    }

    NewPatientNotif({ patient }) {
        const { newPatientPlusOne, enqueueSnackbar } = this.props;
        newPatientPlusOne();
        enqueueSnackbar(`Votre patient ${patient.pseudo} s'est inscrit`, {
            variant: 'info',
            persist: true,
        });
    }

    RdvCreateNotif({ debut, pseudo }) {
        const { newRdvPlusOne, enqueueSnackbar } = this.props;
        const date = moment(debut).format('dddd DD MMMM à HH:mm');
        newRdvPlusOne();
        enqueueSnackbar(`Vous patient ${pseudo} a pris un rendez-vous
        le ${date}`, {
            variant: 'success',
            persist: true,
        });
    }

    RdvCancelNotif({
        debut, pseudo, confirme, raison,
    }) {
        const { newRdvMinusOne, enqueueSnackbar } = this.props;
        const date = moment(debut).format('dddd DD MMMM à HH:mm');
        newRdvMinusOne();
        enqueueSnackbar(`Vous patient ${pseudo} a annulé le rendez-vous
        ${confirme ? '' : 'non'} confirmé du ${date}. ${raison && `Raison: "${raison}"`}`, {
            variant: 'warning',
            persist: true,
        });
    }

    render() {
        const { isRefreshing } = this.state;
        if (isRefreshing) return <this.loadingPage />;
        return (
            <Router>
                <NavDrawer />
                <Suspense fallback={<this.loadingPage />}>
                    <Switch>
                        <Route path={routes.home} exact component={HomePage} />
                        <this.OrthoRoute path={routes.orthoPanel.agenda} component={AgendaPage} />
                        <this.OrthoRoute
                            path={routes.orthoPanel.listePatient}
                            component={listePatientPage}
                        />
                        <this.OrthoRoute
                            path={routes.orthoPanel.parametre}
                            component={ParametrePage}
                        />
                        <this.AuthenticateRoute path={routes.rendezVous} component={ListeRdvPage} />
                        <this.AuthenticateRoute path={routes.compte} component={ComptePage} />
                        <Route path={routes.resetPassword} component={ResetPasswordPage} />
                        <Route path={routes.cgu} component={CguPage} />
                        <Route path={routes.mentionLegal} component={MentionLegalPage} />
                        <Route path={routes.confidentialite} component={ConfidentialitePage} />
                        <Route component={NotFoundPage} />
                    </Switch>
                </Suspense>
                <Footer />
            </Router>
        );
    }
}

const mapStateToProps = (state) => ({
    isAuthenticated: state.authReducer.isAuthenticated,
    isOrtho: state.authReducer.isOrtho,
    newPatient: state.alerteReducer.newPatient,
    newRdv: state.alerteReducer.newRdv,
    socketMessage: state.alerteReducer.socketMessage,
});

const mapDispatchToProps = (dispatch) => ({
    autoLogin: () => dispatch(actionsAuth.autoLogin()),
    newRdvMinusOne: () => dispatch(actionsAlerte.newRdvMinusOne()),
    newRdvPlusOne: () => dispatch(actionsAlerte.newRdvPlusOne()),
    newPatientPlusOne: () => dispatch(actionsAlerte.newPatientPlusOne()),
});

App.propTypes = {
    autoLogin: PropTypes.func.isRequired,
    newRdvMinusOne: PropTypes.func.isRequired,
    newRdvPlusOne: PropTypes.func.isRequired,
    newPatientPlusOne: PropTypes.func.isRequired,
    enqueueSnackbar: PropTypes.func.isRequired,
    socketMessage: PropTypes.shape({
        event: PropTypes.string,
        debut: PropTypes,
        patient: PropTypes.objectOf(PropTypes.string),
        confirme: PropTypes.bool,
    }),
    isAuthenticated: PropTypes.bool.isRequired,
    isOrtho: PropTypes.bool.isRequired,
};

App.defaultProps = {
    socketMessage: null,
};


export default connect(mapStateToProps, mapDispatchToProps)(withSnackbar(App));

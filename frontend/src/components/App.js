import React, { Component, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { CircularProgress } from '@material-ui/core';
import { withSnackbar } from 'notistack';
import { connect } from 'react-redux';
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
const AgendaPage = lazy(() => import('./Ortho_panel/Agenda/Agenda.page'));
const listePatientPage = lazy(() => import('./Ortho_panel/Liste_patient/ListePatient.page'));
const ParametrePage = lazy(() => import('./Ortho_panel/Parametre/Parametre.page'));
const ListeRdvPage = lazy(() => import('./Patient/ListeRdv.page.js'));
const ComptePage = lazy(() => import('./Users/Compte.page'));

class App extends Component {
    constructor() {
        super();
        this.RdvCreateNotif = this.RdvCreateNotif.bind(this);
        this.RdvCancelNotif = this.RdvCancelNotif.bind(this);
        this.NewPatientNotif = this.NewPatientNotif.bind(this);
    }

    /**
     * Récupére les changements de messages envoyé par le socket
     */
    componentDidUpdate(prevProps) {
        const {socket_message} = this.props;
        if (prevProps.socket_message !== socket_message) {
            this.socketListener(this.props.socket_message);
        }
    }


    getNotifier(event) {
        if (event === 'RDV_CANCELED') {
            return this.RdvCancelNotif;
        }
        if (event === 'RDV_CREATED') {
            return this.RdvCreateNotif;
        }
        if (event === 'NEW_PATIENT') {
            return this.NewPatientNotif;
        } throw Error('invalide format');
    }

    RdvCancelNotif({ debut, patient, confirme }) {
        const { newRdvMinusOne, enqueueSnackbar} = this.props;
        const date = moment(debut).format('dddd DD MMMM à HH:mm');
        newRdvMinusOne();
        enqueueSnackbar(`Vous patient ${patient.prenom} ${patient.nom} a annulé le rendez-vous
        ${confirme ? '' : 'non'} confirmé du ${date}`, {
            variant: 'warning',
            persist: true,
        });
    }

    RdvCreateNotif({ debut, patient }) {
        const date = moment(debut).format('dddd DD MMMM à HH:mm');
        this.props.newRdv_plus_one();
        this.props.enqueueSnackbar(`Vous patient ${patient.prenom} ${patient.nom} a pris un rendez-vous
        le ${date}`, {
            variant: 'success',
            persist: true,
        });
    }

    NewPatientNotif({ patient }) {
        this.props.newPatient_plus_one();
        this.props.enqueueSnackbar(`Votre patient ${patient.prenom} ${patient.nom} s'est inscrit`, {
            variant: 'info',
            persist: true,
        });
    }

    /**
     * Route pour les utilisateurs authentifié
     */
    AuthenticateRoute = ({ component: Componenent, ...rest }) => (
        <Route
            {...rest}
            render={(props) => (
                this.props.isAuthenticated === true
                    ? <Componenent {...props} />
                    : <NotFoundPage />
            )}
        />
    );

    /**
     * Route pour les utilisateurs authentifié et orthophoniste
     */
    OrthoRoute = ({ component: Componenent, ...rest }) => (
        <Route
            {...rest}
            render={(props) => (
                (this.props.isAuthenticated && this.props.is_ortho)
                    ? <Componenent {...props} />
                    : <NotFoundPage />
            )}
        />
    );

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
        return notifier(socketMessage);
    }


    /**
     * Auto-connect au rafraichissement de page.
     */
    componentDidMount() {
        this.props.autoLogin();
    }


    render() {
        return (
            <Router>
                <NavDrawer />
                <Suspense fallback={<this.loadingPage />}>
                    <Switch>
                        <Route path={routes.home} exact component={HomePage} />
                        <this.OrthoRoute path={routes.Ortho_panel.agenda} component={AgendaPage} />
                        <this.OrthoRoute path={routes.Ortho_panel.listePatient} component={listePatientPage} />
                        <this.OrthoRoute path={routes.Ortho_panel.parametre} component={ParametrePage} />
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
    is_ortho: state.authReducer.is_ortho,
    new_patient: state.alerteReducer.new_patient,
    new_rdv: state.alerteReducer.new_rdv,
    socket_message: state.alerteReducer.socket_message,
});

const mapDispatchToProps = (dispatch) => ({
    autoLogin: () => dispatch(actionsAuth.autoLogin()),
    newRdvMinusOne: () => dispatch(actionsAlerte.newRdvMinusOne()),
    newRdv_plus_one: () => dispatch(actionsAlerte.newRdv_plus_one()),
    newPatient_plus_one: () => dispatch(actionsAlerte.newPatient_plus_one()),
});


export default connect(mapStateToProps, mapDispatchToProps)(withSnackbar(App));

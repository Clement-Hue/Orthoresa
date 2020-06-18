import React, { Component, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { CircularProgress } from '@material-ui/core';
import { withSnackbar, ProviderContext } from 'notistack';
import { connect } from 'react-redux';
import moment from 'moment';
import { ThunkDispatch } from 'redux-thunk';
import { bindActionCreators } from 'redux';
import NavDrawer from '#components/Header';
import Footer from '#components/Footer';
import {
    HomePage, NotFoundPage, CguPage, ConfidentialitePage, MentionLegalPage,
} from './Autres';
import { ResetPasswordPage } from '#components/Users';
import routes from '#components/Routes';
import * as actionsAuth from '#actions/auth';
import * as actionsAlerte from '#actions/alerte';
import { AppState } from './store/store';
import { AppActions } from './store/types/actions';
import {
    SocketRdvData, SocketPatientData, SocketEvent, PatientData, ValidatedRdvData,
} from '#types';


// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./Ortho_panel/Agenda/AgendaPage'));
const listePatientPage = lazy(() => import('./Ortho_panel/Liste_patient/ListPatientPage'));
const ParametrePage = lazy(() => import('./Ortho_panel/Parametre/ParamPage'));
const ListeRdvPage = lazy(() => import('./Patient/ListRdvPage'));
const ComptePage = lazy(() => import('./Users/Compte/ComptePage'));

class App extends Component<Props, {}> {
    constructor(props: Props) {
        super(props);
        this.RdvCreateNotif = this.RdvCreateNotif.bind(this);
        this.RdvCancelNotif = this.RdvCancelNotif.bind(this);
        this.NewPatientNotif = this.NewPatientNotif.bind(this);
        this.OrthoRoute = this.OrthoRoute.bind(this);
        this.AuthenticateRoute = this.AuthenticateRoute.bind(this);
    }

    /**
     * Auto-connect au rafraichissement de page.
     */
    async componentDidMount() {
        const { autoLogin } = this.props;
        await autoLogin();
    }

    /**
     * Récupére les changements de messages envoyé par le socket
     */
    componentDidUpdate(prevProps: Props) {
        const { socketMessage } = this.props;
        if (socketMessage && prevProps.socketMessage !== socketMessage) {
            this.socketListener(socketMessage);
        }
    }


    getNotifier(event: SocketEvent) {
        if (event === SocketEvent.RDV_CANCELED) return this.RdvCancelNotif;
        if (event === SocketEvent.RDV_CREATED) return this.RdvCreateNotif;
        if (event === SocketEvent.NEW_PATIENT) return this.NewPatientNotif;
        return null;
    }

    /**
     * Spinner de chargement des pages
     */
    loadingPage = () => (
        <div className="d-flex py-5 justify-content-center"><CircularProgress /></div>
    );

    /**
     * Route pour les utilisateurs authentifié et orthophoniste
     */
    OrthoRoute(
        { component: Componenent, path }: {component: React.LazyExoticComponent<any>, path: string},
    ) {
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
    }

    /**
     * Route pour les utilisateurs authentifié
     */
    AuthenticateRoute(
        { component: Componenent, path }:
        { component: React.LazyExoticComponent<any>, path: string},
    ) {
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
    }

    /**
     * Envoie une notifier si il y'a un nouveau rendez-vous ou un nouveau patient.
     * Et met à jour les indicateurs.
     * @param {*} socketMessage: message envoyé par le socket
     */
    socketListener(socketMessage: SocketRdvData | SocketPatientData) {
        const { event } = socketMessage;
        const notifier: any = this.getNotifier(event);
        if (!notifier) return null;
        return notifier(socketMessage);
    }

    NewPatientNotif({ patient }: { patient: PatientData}) {
        const { newPatientPlusOne, enqueueSnackbar } = this.props;
        newPatientPlusOne();
        enqueueSnackbar(`Votre patient ${patient.pseudo} s'est inscrit`, {
            variant: 'info',
            persist: true,
        });
    }

    RdvCreateNotif({ debut, pseudo }: { debut: Date, pseudo: string}) {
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
    }: ValidatedRdvData) {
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
        const { isRefreshing } = this.props;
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

const mapStateToProps = (state: AppState) => ({
    isAuthenticated: state.authReducer.isAuthenticated,
    isOrtho: state.authReducer.isOrtho,
    isRefreshing: state.authReducer.isRefreshing,
    newPatient: state.alerteReducer.newPatient,
    newRdv: state.alerteReducer.newRdv,
    socketMessage: state.alerteReducer.socketMessage,
});

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    autoLogin: bindActionCreators(actionsAuth.autoLogin, dispatch),
    newRdvMinusOne: bindActionCreators(actionsAlerte.newRdvMinusOne, dispatch),
    newRdvPlusOne: bindActionCreators(actionsAlerte.newRdvPlusOne, dispatch),
    newPatientPlusOne: bindActionCreators(actionsAlerte.newPatientPlusOne, dispatch),
});

interface Props extends ProviderContext {
    autoLogin: () => void,
    newRdvMinusOne: () => void,
    newRdvPlusOne: () => void,
    newPatientPlusOne: () => void,
    socketMessage?: SocketRdvData | SocketPatientData,
    isAuthenticated: boolean,
    isOrtho: boolean,
    isRefreshing: boolean,
}

export default connect(mapStateToProps, mapDispatchToProps)(withSnackbar(App));

import React, { Component, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { CircularProgress } from '@mui/material';
import { withSnackbar, ProviderContext } from 'notistack';
import { connect } from 'react-redux';
import moment from 'moment';
import { ThunkDispatch } from 'redux-thunk';
import { bindActionCreators } from 'redux';
import { AppState, AppActions } from 'store';
import DrawerMenu from 'components/menu';
import Footer from 'components/footer';
import { ResetPasswordPage } from 'components/users';
import routes from 'routes';
import {
    SocketRdvData, SocketPatientData, SocketEvent, Patient, ValidatedRdvData,
} from 'types';
import RestrictedRoute from 'components/routes/restricted-route';
import {
    HomePage, NotFoundPage, CguPage, ConfidentialitePage, MentionLegalPage,
} from './other';
import * as actionsAuth from '#actions/auth';
import * as actionsAlerte from '#actions/alerte';

// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./doctor-panel/Agenda/agenda'));
const PatientListPage = lazy(() => import('components/doctor-panel/patient-list/patient-list-page'));
const ParametrePage = lazy(() => import('./doctor-panel/settings/settings-page'));
const ListeRdvPage = lazy(() => import('./patient-panel/ListRdvPage'));
const AccountPage = lazy(() => import('./users/account/account-page'));

/**
 * Spinner de chargement des pages
 */
const LoadingPage: React.FC = () => (
    <div className="d-flex py-5 justify-content-center"><CircularProgress /></div>
);

class App extends Component<Props, {}> {
    constructor(props: Props) {
        super(props);
        this.RdvCreateNotif = this.RdvCreateNotif.bind(this);
        this.RdvCancelNotif = this.RdvCancelNotif.bind(this);
        this.NewPatientNotif = this.NewPatientNotif.bind(this);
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
     * Envoie une notifier si il y'a un nouveau rendez-vous ou un nouveau patient.
     * Et met à jour les indicateurs.
     * @param {*} socketMessage: message envoyé par le socket
     */
    socketListener(socketMessage: SocketRdvData | SocketPatientData) {
        const { event, counters } = socketMessage;
        const { newRdv, newPatient } = this.props;
        if (event) {
            const notifier: any = this.getNotifier(event);
            if (notifier) notifier(socketMessage);
        } else if (counters) {
            newRdv(counters?.rdv);
            newPatient(counters?.patient);
        }
    }

    NewPatientNotif({ patient }: { patient: Patient}) {
        const { enqueueSnackbar } = this.props;
        enqueueSnackbar(`Votre patient ${patient.pseudo} s'est inscrit`, {
            variant: 'info',
            persist: true,
        });
    }

    RdvCreateNotif({ debut, pseudo }: { debut: Date, pseudo: string}) {
        const { enqueueSnackbar } = this.props;
        const date = moment(debut).format('dddd DD MMMM à HH:mm');
        enqueueSnackbar(`Vous patient ${pseudo} a pris un rendez-vous
        le ${date}`, {
            variant: 'success',
            persist: true,
        });
    }

    RdvCancelNotif({
        start, pseudo, confirm, reason,
    }: ValidatedRdvData) {
        const { enqueueSnackbar } = this.props;
        const date = moment(start).format('dddd DD MMMM à HH:mm');
        enqueueSnackbar(`Vous patient ${pseudo} a annulé le rendez-vous
        ${confirm ? '' : 'non'} confirmé du ${date}. ${reason && `Raison: "${reason}"`}`, {
            variant: 'warning',
            persist: true,
        });
    }

    render() {
        const { isRefreshing, isAuthenticated, isDoctor } = this.props;
        if (isRefreshing) return <LoadingPage />;
        return (
            <Router>
                <DrawerMenu />
                <Suspense fallback={<LoadingPage />}>
                    <Routes>
                        <Route path={routes.home} element={<HomePage />} />
                        <Route
                            element={<RestrictedRoute condition={isAuthenticated && isDoctor} />}
                        >
                            <Route path={routes.orthoPanel.agenda} element={<AgendaPage />} />
                            <Route
                                path={routes.orthoPanel.listePatient}
                                element={<PatientListPage />}
                            />
                            <Route path={routes.orthoPanel.parametre} element={<ParametrePage />} />
                        </Route>
                        <Route
                            element={<RestrictedRoute condition={isAuthenticated} />}
                        >
                            <Route path={routes.rendezVous} element={<ListeRdvPage />} />
                            <Route path={routes.account} element={<AccountPage />} />
                        </Route>

                        <Route path={routes.resetPassword} element={<ResetPasswordPage />} />
                        <Route path={routes.cgu} element={<CguPage />} />
                        <Route path={routes.mentionLegal} element={<MentionLegalPage />} />
                        <Route path={routes.confidentialite} element={<ConfidentialitePage />} />
                        <Route element={<NotFoundPage />} />
                    </Routes>
                </Suspense>
                <Footer />
            </Router>
        );
    }
}

const mapStateToProps = (state: AppState) => ({
    isAuthenticated: state.authReducer.isAuthenticated,
    isDoctor: state.authReducer.isOrtho,
    isRefreshing: state.authReducer.isRefreshing,
    newPatient: state.alerteReducer.newPatient,
    newRdv: state.alerteReducer.newRdv,
    socketMessage: state.alerteReducer.socketMessage,
});

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    newRdv: bindActionCreators(actionsAlerte.nbNewRdv, dispatch),
    newPatient: bindActionCreators(actionsAlerte.nbNewPatient, dispatch),
    autoLogin: bindActionCreators(actionsAuth.autoLogin, dispatch),
});

interface Props extends ProviderContext {
    newRdv: (nb: number) => void
    newPatient: (nb: number) => void
    autoLogin: () => void,
    socketMessage?: SocketRdvData | SocketPatientData,
    isAuthenticated: boolean,
    isDoctor: boolean,
    isRefreshing: boolean,
}

export default connect(mapStateToProps, mapDispatchToProps)(withSnackbar(App));

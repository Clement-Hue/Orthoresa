import React, { Component, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { withSnackbar, ProviderContext } from 'notistack';
import { connect } from 'react-redux';
import { ThunkDispatch } from 'redux-thunk';
import { bindActionCreators } from 'redux';
import { AppState, AppActions } from 'store';
import DrawerMenu from 'components/menu';
import Footer from 'components/footer';
import { ResetPasswordPage } from 'components/users';
import routes from 'routes';
import RestrictedRoute from 'components/routes/restricted-route';
import {
    HomePage, NotFoundPage, CguPage, ConfidentialitePage, MentionLegalPage,
} from './other';
import * as actionsAuth from '#actions/auth';
import * as actionsAlerte from '#actions/alerte';
import { LoadingSpinner } from '#share';

// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./doctor-panel/agenda/agenda'));
const PatientListPage = lazy(() => import('components/doctor-panel/patient-list/patient-list-page'));
const ParametrePage = lazy(() => import('./doctor-panel/settings/settings-page'));
const ListeRdvPage = lazy(() => import('./patient-panel/ListRdvPage'));
const AccountPage = lazy(() => import('./users/account/account-page'));

class App extends Component<Props, {}> {
    /**
     * Auto-connect au rafraichissement de page.
     */
    async componentDidMount() {
        const { autoLogin } = this.props;
        await autoLogin();
    }

    render() {
        const { isRefreshing, isAuthenticated, isDoctor } = this.props;
        if (isRefreshing) return <LoadingSpinner />;
        return (
            <Router>
                <DrawerMenu />
                <Suspense fallback={<LoadingSpinner />}>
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
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </Suspense>
                <Footer />
            </Router>
        );
    }
}

const mapStateToProps = (state: AppState) => ({
    isAuthenticated: state.authReducer.isAuthenticated,
    isDoctor: state.authReducer.isDoctor,
    isRefreshing: state.authReducer.isRefreshing,
});

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    newRdv: bindActionCreators(actionsAlerte.nbNewRdv, dispatch),
    newPatient: bindActionCreators(actionsAlerte.nbNewPatient, dispatch),
    autoLogin: bindActionCreators(actionsAuth.autoLogin, dispatch),
});

interface Props extends ProviderContext {
    autoLogin: () => void,
    isAuthenticated: boolean,
    isDoctor: boolean,
    isRefreshing: boolean,
}

export default connect(mapStateToProps, mapDispatchToProps)(withSnackbar(App));

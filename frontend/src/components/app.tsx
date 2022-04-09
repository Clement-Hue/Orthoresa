import React, {
    lazy, Suspense, useEffect,
} from 'react';
import {
    BrowserRouter as Router, Route, Routes,
} from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AppState, useAppDispatch } from 'store';
import DrawerMenu from 'components/menu';
import Footer from 'components/footer';
import { ResetPasswordPage } from 'components/users';
import routes from 'routes';
import RestrictedRoute from 'components/routes/restricted-route';
import SocketNotification from 'components/socket-notification';
import {
    HomePage, NotFoundPage, CguPage, ConfidentialitePage, MentionLegalPage,
} from './other';
import * as actionsAuth from '#actions/auth';
import { LoadingSpinner } from '#share';

// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./doctor-panel/agenda/agenda'));
const PatientListPage = lazy(() => import('components/doctor-panel/patient-list/patient-list-page'));
const ParametrePage = lazy(() => import('./doctor-panel/settings/settings-page'));
const ListeRdvPage = lazy(() => import('./patient-panel/ListRdvPage'));
const AccountPage = lazy(() => import('./users/account/account-page'));

const App = () => {
    const dispatch = useAppDispatch();
    const isAuthenticated = useSelector((state: AppState) => state.authReducer.isAuthenticated);
    const isDoctor = useSelector((state: AppState) => state.authReducer.isDoctor);
    const isRefreshing = useSelector((state: AppState) => state.authReducer.isRefreshing);
    /**
     * Auto-connect au rafraichissement de page.
     */
    useEffect(() => {
        (async function connectOnRefresh() {
            const autoLogin = () => dispatch(actionsAuth.autoLogin());
            await autoLogin();
        }());
    }, [dispatch]);

    return isRefreshing ? <LoadingSpinner /> : (
        <>
            <SocketNotification />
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
        </>
    );
};

export default App;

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
import io from 'socket.io-client';
import TokenStorage from 'store/tokenStorage';
import { CancelledRdvData, Patient, RendezVous } from 'types';
import {
    HomePage, NotFoundPage, CguPage, ConfidentialitePage, MentionLegalPage,
} from './other';
import * as actionsAuth from '#actions/auth';
import { LoadingSpinner } from '#share';
import { cancelledRdv, newPatient, newRdv } from '#actions/realTime';

// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./doctor-panel/agenda/agenda'));
const PatientListPage = lazy(() => import('components/doctor-panel/patient-list/patient-list-page'));
const ParametrePage = lazy(() => import('./doctor-panel/settings/settings-page'));
const ListeRdvPage = lazy(() => import('./patient-panel/ListRdvPage'));
const AccountPage = lazy(() => import('./users/account/account-page'));

const App = () => {
    const dispatch = useAppDispatch();
    const role = useSelector((state: AppState) => state.auth.role);
    const isRefreshing = useSelector((state: AppState) => state.auth.isRefreshing);

    useEffect(() => {
        if (role === 'Doctor') {
            const socket = io(process.env.REACT_APP_BASE_URL!, {
                path: '/sio/socket.io',
                auth: {
                    token: TokenStorage.getToken(),
                },
            });
            socket.on('new_rdv', (data: RendezVous) => dispatch(newRdv(data)));
            socket.on('cancelled_rdv', (data: CancelledRdvData) => dispatch(cancelledRdv(data)));
            socket.on('new_patient', (data: Patient) => dispatch(newPatient(data)));
            return () => {
                socket.off('new_rdv');
                socket.off('new_patient');
                socket.off('cancelled_rdv');
            };
        }
        return undefined;
    }, [dispatch, role]);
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
        <Router>
            <SocketNotification />
            <DrawerMenu />
            <Suspense fallback={<LoadingSpinner />}>
                <Routes>
                    <Route path={routes.home} element={<HomePage />} />
                    <Route
                        element={<RestrictedRoute condition={role === 'Doctor'} />}
                    >
                        <Route path={routes.orthoPanel.agenda} element={<AgendaPage />} />
                        <Route
                            path={routes.orthoPanel.listePatient}
                            element={<PatientListPage />}
                        />
                        <Route path={routes.orthoPanel.parametre} element={<ParametrePage />} />
                    </Route>
                    <Route
                        element={<RestrictedRoute condition={role !== null} />}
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
};

export default App;

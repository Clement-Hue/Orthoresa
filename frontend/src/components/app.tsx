import React, {
    lazy, Suspense, useEffect, useRef,
} from 'react';
import { Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AppState, useAppDispatch } from 'store';
import DrawerMenu from 'components/menu';
import Footer from 'components/footer';
import { ResetPasswordPage } from 'components/users';
import routes from 'routes';
import RestrictedRoute from 'components/routes/restricted-route';
import SocketNotification from 'components/socket-notification';
import io, { Socket } from 'socket.io-client';
import TokenStorage from 'store/tokenStorage';
import {
    CancelledRdvData, Patient, RendezVous, SocketEvent,
} from 'types';
import * as api from 'api';
import {
    HomePage, NotFoundPage, CguPage, ConfidentialitePage, MentionLegalPage,
} from './other';
import * as actionsAuth from '#actions/auth';
import { LoadingSpinner } from '#share';
import { cancelledRdv, newPatient, newRdv } from '#actions/realTime';
import { setNewPatientList, setNewRdvList } from '#actions/counter';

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
    const socket = useRef<Socket>();

    useEffect(() => {
        (async function fetchNewPatientList() {
            const data = await api.getPatients({ isActive: false });
            dispatch(setNewPatientList(data));
        }());
    }, [dispatch]);

    useEffect(() => {
        (async function fetchNewRdvList() {
            const data = await api.getRdvs(new Date());
            dispatch(setNewRdvList((data ?? []).filter((rdv) => (
                !rdv.confirm && rdv.takeBy === 'Patient'
            ))));
        }());
    }, [dispatch]);

    useEffect(() => {
        if (role === 'Doctor') {
            socket.current = io(process.env.REACT_APP_BASE_URL!, {
                path: '/sio/socket.io', auth: { token: TokenStorage.getToken() },
            });
            socket.current?.on(
                SocketEvent.NEW_RDV,
                (data: RendezVous) => dispatch(newRdv(data)),
            );
            socket.current?.on(
                SocketEvent.CANCELLED_RDV,
                (data: CancelledRdvData) => dispatch(cancelledRdv(data)),
            );
            socket.current?.on(
                SocketEvent.NEW_PATIENT,
                (data: Patient) => dispatch(newPatient(data)),
            );
        }
        if (role === null && socket) {
            socket.current?.disconnect();
        }
        return () => {
            socket.current?.off(SocketEvent.NEW_RDV);
            socket.current?.off(SocketEvent.NEW_PATIENT);
            socket.current?.off(SocketEvent.CANCELLED_RDV);
        };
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
        <>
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
        </>
    );
};

export default App;

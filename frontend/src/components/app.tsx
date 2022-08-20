import React, {
    lazy, Suspense, useCallback, useEffect, useRef, useState,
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
import TokenStorage from 'store/token-storage';
import {
    CancelledRdvData, Patient, RendezVous, SocketEvent,
} from 'types';
import * as api from 'api';
import { styled } from '@mui/material';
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
const PatientInformationPage = lazy(() => import('./doctor-panel/patient-list/patient-information-page'));

const Wrapper = styled('div')(({ theme }) => {
    const appBarHeight = 70;
    return {
        padding: '20px 0',
        boxSizing: 'border-box',
        overflow: 'auto',
        position: 'relative',
        top: appBarHeight,
        height: `calc(100vh - (${appBarHeight}px + ${theme.components?.Footer.height}px))`,
    };
});

const App = () => {
    const dispatch = useAppDispatch();
    const role = useSelector((state: AppState) => state.auth.role);
    const [isRefreshing, setIsRefreshing] = useState(true);
    const socket = useRef<Socket>();

    const fetchCounter = useCallback(async () => {
        dispatch(setNewRdvList(
            await api.getRdvs(new Date()),
        ));
        dispatch(setNewPatientList(
            await api.getPatients({ isActive: false }),
        ));
    }, [dispatch]);

    useEffect(() => {
        if (role === 'Doctor') {
            fetchCounter();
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
    }, [dispatch, fetchCounter, role]);

    /**
     * Auto-connect au rafraichissement de page.
     */
    useEffect(() => {
        (async function connectOnRefresh() {
            try {
                const autoLogin = () => dispatch(actionsAuth.autoLogin());
                await autoLogin();
            } finally {
                setIsRefreshing(false);
            }
        }());
    }, [dispatch]);

    return isRefreshing ? <LoadingSpinner /> : (
        <Suspense fallback={<LoadingSpinner />}>
            <SocketNotification />
            <DrawerMenu />
            <Wrapper>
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
                        <Route path={`${routes.orthoPanel.listePatient}/:patientId`} element={<PatientInformationPage />} />
                        <Route path={routes.orthoPanel.parametre} element={<ParametrePage />} />
                    </Route>
                    <Route
                        element={<RestrictedRoute condition={role === 'Patient'} />}
                    >
                        <Route path={routes.rendezVous} element={<ListeRdvPage />} />
                    </Route>
                    <Route
                        element={<RestrictedRoute condition={role !== null} />}
                    >
                        <Route path={routes.account} element={<AccountPage />} />
                    </Route>

                    <Route path={routes.resetPassword} element={<ResetPasswordPage />} />
                    <Route path={routes.cgu} element={<CguPage />} />
                    <Route path={routes.mentionLegal} element={<MentionLegalPage />} />
                    <Route path={routes.confidentialite} element={<ConfidentialitePage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </Wrapper>
            <Footer />
        </Suspense>
    );
};

export default App;

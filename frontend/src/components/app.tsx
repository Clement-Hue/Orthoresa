import React, {
    lazy, Suspense, useEffect, useState,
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
import io from 'socket.io-client';
import TokenStorage from 'store/tokenStorage';
import { RendezVous, RendezVousCancelledData } from 'types';
import { EventBody, EventTitle } from 'components/share/event-notification/event-notification';
import moment from 'moment';
import {
    HomePage, NotFoundPage, CguPage, ConfidentialitePage, MentionLegalPage,
} from './other';
import * as actionsAuth from '#actions/auth';
import { EventNotification, EventNotificationStack, LoadingSpinner } from '#share';

// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./doctor-panel/agenda/agenda'));
const PatientListPage = lazy(() => import('components/doctor-panel/patient-list/patient-list-page'));
const ParametrePage = lazy(() => import('./doctor-panel/settings/settings-page'));
const ListeRdvPage = lazy(() => import('./patient-panel/ListRdvPage'));
const AccountPage = lazy(() => import('./users/account/account-page'));

const App = () => {
    const dispatch = useAppDispatch();
    const [eventNotification, setEventNotification] = useState<Notifications[]>([]);
    const isAuthenticated = useSelector((state: AppState) => state.authReducer.isAuthenticated);
    const isDoctor = useSelector((state: AppState) => state.authReducer.isDoctor);
    const isRefreshing = useSelector((state: AppState) => state.authReducer.isRefreshing);
    /**
     * Auto-connect au rafraichissement de page.
     */
    useEffect(() => {
        (async function connectOnRefresh() {
            const autoLogin = () => dispatch(actionsAuth.autoLogin());
            const role = await autoLogin();
            if (role === 'Doctor') {
                const socket = io('localhost:8000', {
                    path: '/sio/socket.io',
                    auth: {
                        token: TokenStorage.getToken(),
                    },
                });
                socket.on('new_rdv', (data: RendezVous) => {
                    setEventNotification((list) => [...list,
                        {
                            title: 'Nouvelle demande de rendez-vous',
                            body: `Votre patient ${data.patient.pseudo} a demandé un rendez-vous le 
                                ${moment(data.start).format('LL à HH:mm')}.`,
                        },
                    ]);
                });
                socket.on('cancelled_rdv', (data: RendezVousCancelledData) => {
                    setEventNotification((list) => [...list,
                        {
                            title: 'Annulation de rendez-vous',
                            body: `Votre patient ${data.patient.pseudo} a annulé le rendez-vous du 
                                ${moment(data.start).format('LL à HH:mm')}.
                                ${data.reason ? `Raison: ${data.reason}` : ''}.`,
                        },
                    ]);
                });
            }
        }());
    }, [dispatch]);

    return isRefreshing ? <LoadingSpinner /> : (
        <>
            <EventNotificationStack>
                {eventNotification.map((event) => (
                    <EventNotification key={event.body} open aria-labelledby="event-title">
                        <EventTitle id="event-title">
                            {event.title}
                        </EventTitle>
                        <EventBody>
                            {event.body}
                        </EventBody>
                    </EventNotification>
                ))}
            </EventNotificationStack>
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

interface Notifications {
    title: string
    body: string
}

export default App;

import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from 'store';
import io from 'socket.io-client';
import TokenStorage from 'store/tokenStorage';
import { Patient, RendezVous, RendezVousCancelledData } from 'types';
import moment from 'moment';
import { EventBody, EventTitle } from 'components/share/event-notification/event-notification';
import { EventNotification, EventNotificationStack } from '#share';

const SocketNotification = () => {
    const [eventNotification, setEventNotification] = useState<Notifications[]>([]);
    const isDoctor = useSelector((state: AppState) => state.authReducer.isDoctor);

    useEffect(() => {
        if (isDoctor) {
            const socket = io(process.env.REACT_APP_BASE_URL!, {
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
                                ${data.reason ? `Raison: '${data.reason}'` : ''}.`,
                    },
                ]);
            });
            socket.on('new_patient', (data: Patient) => {
                setEventNotification((list) => [...list,
                    {
                        title: 'Nouveau patient inscrit',
                        body: `Le patient ${data.firstname} ${data.lastname} s'est inscrit et  a
                             été ajouté à votre liste d'attente`,
                    },
                ]);
            });
            return () => {
                socket.off('new_rdv');
                socket.off('new_patient');
                socket.off('cancelled_rdv');
            };
        }
        return undefined;
    }, [isDoctor]);

    return (
        <EventNotificationStack>
            {eventNotification.map((event, index) => (
                <EventNotification
                    key={event.body}
                    open
                    aria-labelledby="event-title"
                    onClose={() => setEventNotification(
                        (list) => list.filter((e, i) => i !== index),
                    )}
                >
                    <EventTitle id="event-title">
                        {event.title}
                    </EventTitle>
                    <EventBody>
                        {event.body}
                    </EventBody>
                </EventNotification>
            ))}
        </EventNotificationStack>
    );
};

interface Notifications {
    title: string
    body: string
}

export default SocketNotification;

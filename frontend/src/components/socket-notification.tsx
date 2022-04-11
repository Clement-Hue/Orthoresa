import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from 'store';
import moment from 'moment';
import { EventBody, EventTitle } from 'components/share/event-notification/event-notification';
import { EventNotification, EventNotificationStack } from '#share';

const SocketNotification = () => {
    const [eventNotification, setEventNotification] = useState<Notifications[]>([]);
    const newRdv = useSelector((state: AppState) => state.realTime.newRdv);
    const newPatient = useSelector((state: AppState) => state.realTime.newPatient);
    const cancelledRdv = useSelector((state: AppState) => state.realTime.cancelledRdv);

    useEffect(() => {
        if (!newRdv) return;
        setEventNotification((list) => [...list,
            {
                title: 'Nouvelle demande de rendez-vous',
                body: `Votre patient ${newRdv?.patient.pseudo} a demandé un rendez-vous le 
                                ${moment(newRdv?.start).format('LL à HH:mm')}.`,
            },
        ]);
    }, [newRdv]);

    useEffect(() => {
        if (!cancelledRdv) return;
        setEventNotification((list) => [...list,
            {
                title: 'Annulation de rendez-vous',
                body: `Votre patient ${cancelledRdv.patient.pseudo} a annulé le rendez-vous du 
                                ${moment(cancelledRdv.start).format('LL à HH:mm')}.
                                ${cancelledRdv.reason ? `Raison: '${cancelledRdv.reason}'` : ''}.`,
            },
        ]);
    }, [cancelledRdv]);

    useEffect(() => {
        if (!newPatient) return;
        setEventNotification((list) => [...list,
            {
                title: 'Nouveau patient inscrit',
                body: `Le patient ${newPatient.firstname} ${newPatient.lastname} s'est inscrit et  a
                             été ajouté à votre liste d'attente`,
            },
        ]);
    }, [newPatient]);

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

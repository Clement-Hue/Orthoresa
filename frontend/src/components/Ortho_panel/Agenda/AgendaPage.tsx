import React, {
    useState, useEffect, useRef, useCallback,
} from 'react';
import { connect } from 'react-redux';
import FullCalendar from '@fullcalendar/react';
import { EventInput, BusinessHoursInput } from '@fullcalendar/core';
import Agenda from './Agenda';
import * as api from '#api';
import { isOfType } from '#helpers';
import {
    ValidatedAbsData, ValidatedRdvData, Type, SocketRdvData, SocketEvent, SocketPatientData,
} from '#types';
import { AppState } from '#components/store/store';

const COLOR_RDV_CONFIRME = '#7fdae6';
const COLOR_RDV_NON_CONFIRME = '#2737d6';
const COLOR_ABSENCE = '#9df0c7';
const COLOR_TEXT = '#000000';

/**
 *  Créer un event object pour fullcalendar à partir des donnée fetch
 * @param {object} data : data d'une absence fetch au serveur
 */
function createAbsObject(data: ValidatedAbsData): EventInput {
    return {
        id: `${data.id}-abs`,
        start: data.debut,
        end: data.fin,
        title: data.raison,
        textColor: COLOR_TEXT,
        backgroundColor: COLOR_ABSENCE,
        extendedProps: {
            type: 'abs',
        },
    };
}

/**
 *  Créer un event object pour fullcalendar à partir des donnée fetch
 * @param {object} data : data d'un rendez-vous fetch au serveur
 */
function createRdvObject(data: ValidatedRdvData): EventInput {
    return {
        id: `${data.id}-rdv`,
        start: data.debut,
        end: data.fin,
        title: data.pseudo,
        textColor: COLOR_TEXT,
        backgroundColor: data.confirme ? COLOR_RDV_CONFIRME : COLOR_RDV_NON_CONFIRME,
        extendedProps: {
            type: 'rdv',
            confirme: data.confirme,
            commentaire: data.commentaire,
            prisPar: data.prisPar,
        },
    };
}

/**
 * Fetch les absences du serveur
 * @param info: permet de récupérer la range de date
 * @param successCallback: récupére une liste d'event
 */
function getAbsences(info: any, successCallback: (list: EventInput[]) => void) {
    api.getAbsences(info.start, info.end).then((absDatas) => {
        const listAbs = absDatas.map((abs) => createAbsObject(abs));
        successCallback(listAbs);
    });
}

/**
 * Fetch les rendez-vous du serveur
 * @param info: permet de récupérer la range de date
 * @param successCallback: récupére une liste d'event
 */
function getRdvs(info: any, successCallback: (list: EventInput[]) => void) {
    api.getRdvs(info.start, info.end).then((rdvData) => {
        const listRdv = rdvData.map((rdv) => createRdvObject(rdv));
        successCallback(listRdv);
    });
}

const AgendaPage: React.FC<Props> = ({ socketMessage }) => {
    const [businessHours, setBusinessHours] = useState<BusinessHoursInput>(false);
    const [nbOpenWeek, setNbOpenWeek] = useState(0);
    const calendarRef = useRef<FullCalendar>(null);

    /**
     * Ajoute un événement quand celui-ci vient juste d'être créé ou modifié sur le serveur
     * @param {object} newEventData: info du nouvel événement
     * @param {str} type: type d'événement (absence "abs" ou rendez-vous "rdv")
     */
    function addEvent(newEventData: ValidatedAbsData | ValidatedRdvData, type: Type) {
        if (!calendarRef.current) return;
        const calendarApi = calendarRef.current.getApi();
        let newEvent;
        if (type === Type.rdv && isOfType<ValidatedRdvData>(newEventData, 'confirme')) newEvent = createRdvObject(newEventData);
        else if (type === Type.abs && isOfType<ValidatedAbsData>(newEventData, 'raison')) newEvent = createAbsObject(newEventData);
        else throw new Error('invalide type (abs ou rdv)');
        calendarApi.addEvent(newEvent, type);
    }

    /**
     * Met à jour l'affichage d'un event quand celui-ci a été modifié sur le serveur
     * @param eventInfo: data de l'event modifié
     * @param type: "abs" ou "rdv"
     */
    function updateEvent(eventInfo: ValidatedRdvData | ValidatedAbsData, type: Type) {
        if (!calendarRef.current) return;
        const calendarApi = calendarRef.current.getApi();
        const event = calendarApi.getEventById(`${eventInfo.id}-${type}`);
        if (!event) throw new Error('l\'event n\'existe pas');
        event.setDates(eventInfo.debut, eventInfo.fin);
        if (type === Type.rdv && isOfType<ValidatedRdvData>(eventInfo, 'confirme')) {
            event.setProp('backgroundColor', eventInfo.confirme ? COLOR_RDV_CONFIRME : COLOR_RDV_NON_CONFIRME);
            event.setExtendedProp('confirme', eventInfo.confirme);
            event.setExtendedProp('commentaire', eventInfo.commentaire);
        } else if (type === Type.abs && isOfType<ValidatedAbsData>(eventInfo, 'raison')) event.setProp('title', eventInfo.raison);
    }

    /**
     * Supprime un event de l'affichage quand celui-ci a été supprimé sur le serveur
     */
    function deleteEvent({ id }: {id: number}, type: Type) {
        if (!calendarRef.current) return;
        const calendarApi = calendarRef.current.getApi();
        const event = calendarApi.getEventById(`${id}-${type}`);
        if (event) event.remove();
    }

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     * @param  {int} id: id du rendez-vous
     */
    async function updateRdv(data: ValidatedRdvData, id: number) {
        const updatedRdv = await api.updateRdv(id, data);
        updateEvent(updatedRdv, Type.rdv);
    }

    /**
     * Met à jour l'absence dans la Base de donnée
     * @param  {obj} data: data à envoyer à la Base de donnée
     * @param {int} id: id de l'absence
     */
    async function updateAbs(data: ValidatedAbsData, id: number) {
        const updatedAbs = await api.updateAbs(id, data);
        updateEvent(updatedAbs, Type.abs);
    }

    /**
     * Renvoie la fonction qui gére l'évnément du websocket
     * @param {*} event: événement du websocket
     */
    const getEventHandler = useCallback(
        (event: SocketEvent) => {
            if (event === SocketEvent.RDV_CANCELED) return deleteEvent;
            if (event === SocketEvent.RDV_CREATED) return addEvent;
            return null;
        }, [],
    );

    useEffect(() => {
        if (!socketMessage) return;
        const { event } = socketMessage;
        if (event) {
            const handler = getEventHandler(event);
            if (handler) handler(socketMessage as SocketRdvData, Type.rdv);
        }
    }, [getEventHandler, socketMessage]);

    /**
     * Charge du serveur les horaire des jours de travail
     */
    useEffect(() => {
        (async () => {
            const busHours: BusinessHoursInput = [];
            const { jours, nbOpenWeek: openWeek } = await api.getParamOrtho();
            jours.forEach((jour, index) => {
                if (jour.jourOnOff === false) return;
                busHours.push(
                    {
                        daysOfWeek: [index + 1],
                        startTime: jour.debutJour,
                        endTime: jour.debutPauseMidi,
                    },
                    {
                        daysOfWeek: [index + 1],
                        startTime: jour.finPauseMidi,
                        endTime: jour.finJour,
                    },
                );
            });
            setNbOpenWeek(openWeek);
            setBusinessHours(busHours);
        })();
    }, []);

    return (
        <Agenda
            getAbsences={getAbsences}
            getRdvs={getRdvs}
            addEvent={addEvent}
            deleteEvent={deleteEvent}
            updateAbs={updateAbs}
            updateRdv={updateRdv}
            updateEvent={updateEvent}
            businessHours={businessHours}
            calendarRef={calendarRef}
            nbOpenWeek={nbOpenWeek}
        />
    );
};

const mapStateToProps = (state: AppState) => ({
    socketMessage: state.alerteReducer.socketMessage,
});

interface Props {
    socketMessage?: SocketRdvData | SocketPatientData,
}

export default connect(mapStateToProps)(AgendaPage);

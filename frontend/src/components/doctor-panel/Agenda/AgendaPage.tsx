import React, {
    useState, useEffect, useRef,
} from 'react';
import FullCalendar from '@fullcalendar/react';
import { EventInput, BusinessHoursInput } from '@fullcalendar/core';
import * as api from 'api';
import {
    Type, Absence, RendezVous, UpdateAbsData, UpdateRdvData,
} from 'types';
import { isOfType } from 'helper';
import Agenda from './OldAgenda';

const COLOR_RDV_CONFIRME = '#7fdae6';
const COLOR_RDV_NON_CONFIRME = '#2737d6';
const COLOR_ABSENCE = '#9df0c7';

/**
 *  Créer un event object pour fullcalendar à partir des donnée fetch
 * @param {object} data : data d'une absence fetch au serveur
 */
function createAbsObject(data: Absence): EventInput {
    return {
        id: `${data.id}-abs`,
        start: data.start,
        end: data.end,
        title: data.reason,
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
function createRdvObject(data: RendezVous): EventInput {
    return {
        id: `${data.id}-rdv`,
        start: data.start,
        end: data.end,
        title: data.patient.pseudo,
        backgroundColor: data.confirm ? COLOR_RDV_CONFIRME : COLOR_RDV_NON_CONFIRME,
        extendedProps: {
            type: 'rdv',
            confirme: data.confirm,
            commentaire: data.comment,
            prisPar: data.takeBy,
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

const AgendaPage: React.FC<{}> = () => {
    const [businessHours, setBusinessHours] = useState<BusinessHoursInput>(false);
    const [nbOpenWeek, setNbOpenWeek] = useState(0);
    const calendarRef = useRef<FullCalendar>(null);

    /**
     * Met à jour l'affichage d'un event quand celui-ci a été modifié sur le serveur
     * @param eventInfo: data de l'event modifié
     * @param type: "abs" ou "rdv"
     */
    const updateEvent = (eventInfo: RendezVous | Absence, type: Type) => {
        if (!calendarRef.current) return;
        const calendarApi = calendarRef.current.getApi();
        const event = calendarApi.getEventById(`${eventInfo.id}-${type}`);
        if (!event) throw new Error('l\'event n\'existe pas');
        event.setDates(eventInfo.start, eventInfo.end);
        if (type === Type.rdv && isOfType<RendezVous>(eventInfo, 'confirm')) {
            event.setProp('backgroundColor', eventInfo.confirm ? COLOR_RDV_CONFIRME : COLOR_RDV_NON_CONFIRME);
            event.setExtendedProp('confirme', eventInfo.confirm);
            event.setExtendedProp('commentaire', eventInfo.comment);
        } else if (type === Type.abs && isOfType<Absence>(eventInfo, 'reason')) event.setProp('title', eventInfo.reason);
    };

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     * @param  {int} id: id du rendez-vous
     */
    const updateRdv = async (data: UpdateRdvData, id: number) => {
        const updatedRdv = await api.updateRdv(id, data);
        updateEvent(updatedRdv, Type.rdv);
    };

    /**
     * Met à jour l'absence dans la Base de donnée
     * @param  {obj} data: data à envoyer à la Base de donnée
     * @param {int} id: id de l'absence
     */
    const updateAbs = async (data: UpdateAbsData, id: number) => {
        const updatedAbs = await api.updateAbs(id, data);
        updateEvent(updatedAbs, Type.abs);
    };

    /**
     * Charge du serveur les horaire des jours de travail
     */
    useEffect(() => {
        (async () => {
            const busHours: BusinessHoursInput = [];
            const { days, nbOpenWeek: openWeek } = await api.getDoctorSetting();
            days.forEach((jour, index) => {
                if (!jour.activate) return;
                busHours.push(
                    {
                        daysOfWeek: [index + 1],
                        startTime: jour.start,
                        endTime: jour.startBreak,
                    },
                    {
                        daysOfWeek: [index + 1],
                        startTime: jour.endBreak,
                        endTime: jour.end,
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
            updateAbs={updateAbs}
            updateRdv={updateRdv}
            businessHours={businessHours}
            calendarRef={calendarRef}
            nbOpenWeek={nbOpenWeek}
        />
    );
};

export default AgendaPage;

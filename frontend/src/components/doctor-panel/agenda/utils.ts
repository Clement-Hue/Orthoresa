import { BusinessHoursInput, CalendarApi, EventInput } from '@fullcalendar/core';
import { Theme } from '@mui/material/styles';
import { Absence, Day, RendezVous } from 'types';
import * as api from 'api';

const makeAbsEventInput = (abs: Absence): EventInput => ({
    id: `abs_${abs.id}`,
    title: abs.reason,
    start: abs.start,
    end: abs.end,
    extendedProps: {
        data: abs,
    },
});

export const makeRdvEventInput = (rdv: RendezVous, theme?: Theme): EventInput => {
    const eventInput: EventInput = {
        id: `rdv_${rdv.id}`,
        title: `${rdv.patient.firstname} ${rdv.patient.lastname}`,
        start: rdv.start,
        end: rdv.end,
        extendedProps: {
            data: rdv,
        },
    };
    if (rdv.confirm) eventInput.backgroundColor = theme?.palette.events.confirmedRdv;
    return eventInput;
};

export const getAbsenceEvents = (start: Date, end: Date) => api.getAbsences(start, end).then(
    (absList) => absList.map((abs) => makeAbsEventInput(abs)),
);

export const getRendezVousEvents = (theme: Theme) => (start: Date, end: Date) => (
    api.getRdvs(start, end).then(
        (rdvList) => rdvList.map((rdv) => makeRdvEventInput(rdv, theme)),
    )
);

export const addAbsToCalendar = (calendarApi?: CalendarApi) => (absList: Absence[]) => {
    absList.forEach((abs) => {
        calendarApi?.addEvent(makeAbsEventInput(abs), 'abs');
    });
};

export const addRdvToCalendar = (
    calendarApi?: CalendarApi,
    theme?: Theme,
) => (rdvList: RendezVous[]) => {
    rdvList.forEach((rdv) => {
        calendarApi?.addEvent(makeRdvEventInput(rdv, theme), 'rdv');
    });
};

export const updateAbsOnCalendar = (calendarApi?: CalendarApi) => (
    updatedAbs: Absence,
    renewedAbs: Absence[],
) => {
    const absEvent = calendarApi?.getEventById(`abs_${updatedAbs.id}`);
    absEvent?.setDates(updatedAbs.start, updatedAbs.end);
    absEvent?.setExtendedProp('data', updatedAbs);
    absEvent?.setProp('title', updatedAbs.reason);
    renewedAbs.forEach((abs) => {
        calendarApi?.addEvent(makeAbsEventInput(abs), 'abs');
    });
};

export const updateRdvOnCalendar = (calendarApi?: CalendarApi, theme?: Theme) => (
    updatedRdv: RendezVous,
    renewedRdv: RendezVous[],
) => {
    const rdvEvent = calendarApi?.getEventById(`rdv_${updatedRdv.id}`);
    rdvEvent?.setDates(updatedRdv.start, updatedRdv.end);
    rdvEvent?.setExtendedProp('data', updatedRdv);
    rdvEvent?.setProp('title', `${updatedRdv.patient.firstname} ${updatedRdv.patient.lastname}`);
    if (updatedRdv.confirm) rdvEvent?.setProp('backgroundColor', theme?.palette.events.confirmedRdv);
    renewedRdv.forEach((rdv) => {
        calendarApi?.addEvent(makeRdvEventInput(rdv, theme), 'rdv');
    });
};

export const removeRdvFromCalendar = (calendarApi?: CalendarApi) => (
    rdvId: number,
) => calendarApi?.getEventById(`rdv_${rdvId}`)?.remove();

export const removeAbsFromCalendar = (calendarApi?: CalendarApi) => (
    absId: number,
) => calendarApi?.getEventById(`abs_${absId}`)?.remove();

export const makeBusinessHours = (days?: Day[]) => {
    const businessHours: BusinessHoursInput = [];
    days?.forEach((day, i) => {
        if (day.activate) {
            businessHours.push(
                {
                    daysOfWeek: [i + 1],
                    startTime: day.start,
                    endTime: day.startBreak,
                },
                {
                    daysOfWeek: [i + 1],
                    startTime: day.endBreak,
                    endTime: day.end,
                },
            );
        }
    });
    return businessHours;
};

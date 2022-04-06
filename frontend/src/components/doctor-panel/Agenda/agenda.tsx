import React, { useRef, useState } from 'react';
import Calendar from 'components/doctor-panel/Agenda/calendar';
import AddEventDialog from 'components/doctor-panel/Agenda/dialogs/add-event-dialog';
import EditRendezVousDialog from 'components/doctor-panel/Agenda/dialogs/edit-rendez-vous-dialog';
import EditAbsenceDialog from 'components/doctor-panel/Agenda/dialogs/edit-absence-dialog';
import { CalendarApi, EventApi, EventInput } from '@fullcalendar/core';
import FullCalendar from '@fullcalendar/react';
import * as api from 'api';
import { Absence, RendezVous } from 'types';

const makeAbsEventInput = (abs: Absence): EventInput => ({
    title: abs.reason,
    start: abs.start,
    end: abs.end,
    extendedProps: {
        data: abs,
    },
});

const makeRdvEventInput = (rdv: RendezVous): EventInput => ({
    title: rdv.patient.pseudo,
    start: rdv.start,
    end: rdv.end,
    extendedProps: {
        data: rdv,
    },
});

export const getAbsences = (start: Date, end: Date) => api.getAbsences(start, end).then(
    (absList) => absList.map((abs) => makeAbsEventInput(abs)),
);

export const getRendezVous = (start: Date, end: Date) => api.getRdvs(start, end).then(
    (rdvList) => rdvList.map((rdv) => makeRdvEventInput(rdv)),
);

export const handleAddedAbs = (calendarApi?: CalendarApi) => (absList: Absence[]) => {
    absList.forEach((abs) => {
        calendarApi?.addEvent(makeAbsEventInput(abs), 'abs');
    });
};

export const handleAddedRdv = (calendarApi?: CalendarApi) => (rdvList: RendezVous[]) => {
    rdvList.forEach((rdv) => {
        calendarApi?.addEvent(makeRdvEventInput(rdv), 'rdv');
    });
};

export const handleUpdatedAbs = (calendarApi?: CalendarApi) => (
    updatedAbs: Absence,
    renewedAbs: Absence[],
) => {
    const absEvent = calendarApi?.getEvents().find((e) => e.extendedProps.data?.id === updatedAbs.id
    && e.source?.id === 'abs');
    absEvent?.setDates(updatedAbs.start, updatedAbs.end);
    absEvent?.setExtendedProp('data', updatedAbs);
    absEvent?.setProp('title', updatedAbs.reason);
    renewedAbs.forEach((abs) => {
        calendarApi?.addEvent(makeAbsEventInput(abs), 'abs');
    });
};

const Agenda: React.FC<Props> = () => {
    const calendarRef = useRef<FullCalendar>(null);
    const [eventClicked, setEventClicked] = useState<EventApi | null>();
    const [selectedDates, setSelectedDates] = useState<{start: Date, end: Date} | null >(null);
    const handleCloseEditDialog = () => setEventClicked(null);
    return (
        <>
            <Calendar
                setSelectedDates={setSelectedDates}
                setEventClicked={setEventClicked}
                getAbsences={getAbsences}
                getRendezVous={getRendezVous}
                ref={calendarRef}
            />
            <AddEventDialog
                open={!!selectedDates}
                start={selectedDates?.start}
                end={selectedDates?.end}
                onAddedAbs={handleAddedAbs(calendarRef.current?.getApi())}
                onAddedRdv={handleAddedRdv(calendarRef.current?.getApi())}
                onClose={() => setSelectedDates(null)}
            />
            {eventClicked?.source?.id === 'rdv' && (
                <EditRendezVousDialog
                    open
                    onClose={handleCloseEditDialog}
                    rdv={eventClicked.extendedProps.data}
                />
            )}
            {eventClicked?.source?.id === 'abs' && (
                <EditAbsenceDialog
                    open
                    onClose={handleCloseEditDialog}
                    abs={eventClicked.extendedProps.data}
                    onAbsUpdated={handleUpdatedAbs(calendarRef.current?.getApi())}
                />
            )}
        </>
    );
};

interface Props {

}

export default Agenda;

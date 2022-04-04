import React, { useCallback, useRef, useState } from 'react';
import Calendar from 'components/doctor-panel/Agenda/calendar';
import AddEventDialog from 'components/doctor-panel/Agenda/dialogs/add-event-dialog';
import EditRendezVousDialog from 'components/doctor-panel/Agenda/dialogs/edit-rendez-vous-dialog';
import EditAbsenceDialog from 'components/doctor-panel/Agenda/dialogs/edit-absence-dialog';
import { CalendarApi, EventApi, EventInput } from '@fullcalendar/core';
import FullCalendar from '@fullcalendar/react';
import * as api from 'api';
import { Absence, RendezVous } from 'types';

const getAbsEventInput = (abs: Absence): EventInput => ({
    title: abs.reason,
    start: abs.start,
    end: abs.end,
    extendedProps: {
        data: abs, type: 'abs',
    },
});

const getRdvEventInput = (rdv: RendezVous): EventInput => ({
    title: rdv.patient.pseudo,
    start: rdv.start,
    end: rdv.end,
    extendedProps: {
        data: rdv, type: 'rdv',
    },
});

export const getAbsences = (start: Date, end: Date) => api.getAbsences(start, end).then(
    (absList) => absList.map((abs) => getAbsEventInput(abs)),
);

export const getRendezVous = (start: Date, end: Date) => api.getRdvs(start, end).then(
    (rdvList) => rdvList.map((rdv) => getRdvEventInput(rdv)),
);

export const handleAddedAbs = (absList: Absence[], calendarApi: CalendarApi) => {
    absList.forEach((abs) => {
        calendarApi.addEvent(getAbsEventInput(abs), 'abs');
    });
};

export const handleAddedRdv = (rdvList: RendezVous[], calendarApi: CalendarApi) => {
    rdvList.forEach((rdv) => {
        calendarApi.addEvent(getRdvEventInput(rdv), 'rdv');
    });
};

const Agenda: React.FC<Props> = () => {
    const calendarRef = useRef<FullCalendar>(null);
    const [eventClicked, setEventClicked] = useState<EventApi | null>();
    const [selectedDates, setSelectedDates] = useState<{start: Date, end: Date} | null >(null);
    const handleCloseEditDialog = () => setEventClicked(null);
    const selectDate = useCallback((dates: ({start: Date, end: Date} | null)) => {
        setSelectedDates(dates);
    }, [setSelectedDates]);
    const eventClick = useCallback((e: EventApi) => {
        setEventClicked(e);
    }, [setEventClicked]);
    const onAddedAbs = useCallback((abs: Absence[]) => {
        handleAddedAbs(abs, calendarRef.current!.getApi());
    }, []);
    const onAddedRdv = useCallback((rdv: RendezVous[]) => {
        handleAddedRdv(rdv, calendarRef.current!.getApi());
    }, []);
    const handleCloseAddDialog = useCallback(() => {
        setSelectedDates(null);
    }, []);
    return (
        <>
            <Calendar
                setSelectedDates={selectDate}
                setEventClicked={eventClick}
                getAbsences={getAbsences}
                getRendezVous={getRendezVous}
                ref={calendarRef}
            />
            <AddEventDialog
                open={!!selectedDates}
                start={selectedDates?.start}
                end={selectedDates?.end}
                onAddedAbs={onAddedAbs}
                onAddedRdv={onAddedRdv}
                onClose={handleCloseAddDialog}
            />
            {eventClicked?.extendedProps.type === 'rdv' && (
                <EditRendezVousDialog
                    open
                    onClose={handleCloseEditDialog}
                    rdv={eventClicked.extendedProps.data}
                />
            )}
            {eventClicked?.extendedProps.type === 'abs' && (
                <EditAbsenceDialog
                    open
                    onClose={handleCloseEditDialog}
                    abs={eventClicked.extendedProps.data}
                />
            )}
        </>
    );
};

interface Props {

}

export default Agenda;

import React, {
    useCallback, useEffect, useMemo, useRef, useState,
} from 'react';
import Calendar from 'components/doctor-panel/agenda/calendar';
import AddEventDialog from 'components/doctor-panel/agenda/dialogs/add-event-dialog';
import EditRendezVousDialog from 'components/doctor-panel/agenda/dialogs/edit-rendez-vous-dialog';
import EditAbsenceDialog from 'components/doctor-panel/agenda/dialogs/edit-absence-dialog';
import { EventApi } from '@fullcalendar/core';
import FullCalendar from '@fullcalendar/react';
import * as api from 'api';
import { DoctorSetting } from 'types';
import { useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import { AppState } from 'store';
import {
    getAbsenceEvents,
    getRendezVousEvents,
    addAbsToCalendar,
    addRdvToCalendar,
    removeAbsFromCalendar,
    removeRdvFromCalendar,
    updateAbsOnCalendar,
    updateRdvOnCalendar,
    makeBusinessHours,
} from 'components/doctor-panel/agenda/utils';
import { LoadingSpinner } from '#share';

const Agenda: React.FC<{}> = () => {
    const calendarRef = useRef<FullCalendar>(null);
    const theme = useTheme();
    const [doctorSetting, setDoctorSetting] = useState<DoctorSetting>();
    const [eventClicked, setEventClicked] = useState<EventApi | null>();
    const [selectedDates, setSelectedDates] = useState<{start: Date, end: Date} | null >(null);
    const newRdv = useSelector((state: AppState) => state.realTime.newRdv);
    const cancelledRdv = useSelector((state: AppState) => state.realTime.cancelledRdv);
    const handleCloseEditDialog = () => setEventClicked(null);
    const getRendezVousCb = useCallback(
        (start: Date, end: Date) => getRendezVousEvents(theme)(start, end),
        [theme],
    );

    const getBusinessHours = useMemo(
        () => makeBusinessHours(doctorSetting?.days),
        [doctorSetting],
    );

    useEffect(() => {
        if (newRdv) {
            addRdvToCalendar(calendarRef.current?.getApi())([newRdv]);
        }
    }, [newRdv]);

    useEffect(() => {
        if (cancelledRdv) {
            removeRdvFromCalendar(calendarRef.current?.getApi())(cancelledRdv.id);
        }
    }, [cancelledRdv]);

    useEffect(() => {
        (async function fetchBusinessHours() {
            const data = await api.getDoctorSetting();
            setDoctorSetting(data);
        }());
    }, []);

    return (
        <>
            {!doctorSetting ? <LoadingSpinner /> : (
                <Calendar
                    setSelectedDates={setSelectedDates}
                    setEventClicked={setEventClicked}
                    getAbsences={getAbsenceEvents}
                    getRendezVous={getRendezVousCb}
                    businessHours={getBusinessHours}
                    nbOpenWeek={doctorSetting.nbOpenWeek}
                    ref={calendarRef}
                />
            )}
            <AddEventDialog
                open={!!selectedDates}
                start={selectedDates?.start}
                end={selectedDates?.end}
                onAddedAbs={addAbsToCalendar(calendarRef.current?.getApi())}
                onAddedRdv={addRdvToCalendar(calendarRef.current?.getApi(), theme)}
                onClose={() => setSelectedDates(null)}
            />
            {eventClicked?.source?.id === 'rdv' && (
                <EditRendezVousDialog
                    open
                    onClose={handleCloseEditDialog}
                    rdv={eventClicked.extendedProps.data}
                    onRdvUpdated={updateRdvOnCalendar(calendarRef.current?.getApi(), theme)}
                    onRdvDeleted={removeRdvFromCalendar(calendarRef.current?.getApi())}
                />
            )}
            {eventClicked?.source?.id === 'abs' && (
                <EditAbsenceDialog
                    open
                    onClose={handleCloseEditDialog}
                    abs={eventClicked.extendedProps.data}
                    onAbsUpdated={updateAbsOnCalendar(calendarRef.current?.getApi())}
                    onAbsDeleted={removeAbsFromCalendar(calendarRef.current?.getApi())}
                />
            )}
        </>
    );
};

export default Agenda;

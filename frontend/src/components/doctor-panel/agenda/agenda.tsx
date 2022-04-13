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
    getAbsences,
    getRendezVous,
    handleAddedAbs,
    handleAddedRdv,
    handleDeletedAbs,
    handleDeletedRdv,
    handleUpdatedAbs,
    handleUpdatedRdv,
    makeBusinessHours,
    makeRdvEventInput,
} from 'components/doctor-panel/agenda/utils';
import { LoadingSpinner } from '#share';

const Agenda: React.FC<Props> = () => {
    const calendarRef = useRef<FullCalendar>(null);
    const theme = useTheme();
    const [doctorSetting, setDoctorSetting] = useState<DoctorSetting>();
    const [eventClicked, setEventClicked] = useState<EventApi | null>();
    const [selectedDates, setSelectedDates] = useState<{start: Date, end: Date} | null >(null);
    const newRdv = useSelector((state: AppState) => state.realTime.newRdv);
    const cancelledRdv = useSelector((state: AppState) => state.realTime.cancelledRdv);
    const handleCloseEditDialog = () => setEventClicked(null);
    const getRendezVousCb = useCallback(
        (start: Date, end: Date) => getRendezVous(theme)(start, end),
        [theme],
    );

    const getBusinessHours = useMemo(
        () => makeBusinessHours(doctorSetting?.days),
        [doctorSetting],
    );
    useEffect(() => {
        if (newRdv) {
            calendarRef.current?.getApi().addEvent(makeRdvEventInput(newRdv, theme), 'rdv');
        }
    }, [newRdv, theme]);

    useEffect(() => {
        if (cancelledRdv) {
            handleDeletedRdv(calendarRef.current?.getApi())(cancelledRdv.id);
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
                    getAbsences={getAbsences}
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
                onAddedAbs={handleAddedAbs(calendarRef.current?.getApi())}
                onAddedRdv={handleAddedRdv(calendarRef.current?.getApi(), theme)}
                onClose={() => setSelectedDates(null)}
            />
            {eventClicked?.source?.id === 'rdv' && (
                <EditRendezVousDialog
                    open
                    onClose={handleCloseEditDialog}
                    rdv={eventClicked.extendedProps.data}
                    onRdvUpdated={handleUpdatedRdv(calendarRef.current?.getApi(), theme)}
                    onRdvDeleted={handleDeletedRdv(calendarRef.current?.getApi())}
                />
            )}
            {eventClicked?.source?.id === 'abs' && (
                <EditAbsenceDialog
                    open
                    onClose={handleCloseEditDialog}
                    abs={eventClicked.extendedProps.data}
                    onAbsUpdated={handleUpdatedAbs(calendarRef.current?.getApi())}
                    onAbsDeleted={handleDeletedAbs(calendarRef.current?.getApi())}
                />
            )}
        </>
    );
};

interface Props {

}

export default Agenda;

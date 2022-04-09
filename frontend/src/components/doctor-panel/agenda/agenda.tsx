import React, {
    useCallback, useEffect, useMemo, useRef, useState,
} from 'react';
import Calendar from 'components/doctor-panel/agenda/calendar';
import AddEventDialog from 'components/doctor-panel/agenda/dialogs/add-event-dialog';
import EditRendezVousDialog from 'components/doctor-panel/agenda/dialogs/edit-rendez-vous-dialog';
import EditAbsenceDialog from 'components/doctor-panel/agenda/dialogs/edit-absence-dialog';
import {
    BusinessHoursInput, CalendarApi, EventApi, EventInput,
} from '@fullcalendar/core';
import FullCalendar from '@fullcalendar/react';
import * as api from 'api';
import {
    Absence, Day, DoctorSetting, RendezVous,
} from 'types';
import { useTheme } from '@mui/material';
import { Theme } from '@mui/material/styles';
import { LoadingSpinner } from '#share';

const makeAbsEventInput = (abs: Absence): EventInput => ({
    id: `abs_${abs.id}`,
    title: abs.reason,
    start: abs.start,
    end: abs.end,
    extendedProps: {
        data: abs,
    },
});

const makeRdvEventInput = (rdv: RendezVous, theme?: Theme): EventInput => {
    const eventInput: EventInput = {
        id: `rdv_${rdv.id}`,
        title: rdv.patient.pseudo,
        start: rdv.start,
        end: rdv.end,
        extendedProps: {
            data: rdv,
        },
    };
    if (rdv.confirm) eventInput.backgroundColor = theme?.palette.events.confirmedRdv;
    return eventInput;
};

export const getAbsences = (start: Date, end: Date) => api.getAbsences(start, end).then(
    (absList) => absList.map((abs) => makeAbsEventInput(abs)),
);

export const getRendezVous = (theme: Theme) => (start: Date, end: Date) => (
    api.getRdvs(start, end).then(
        (rdvList) => rdvList.map((rdv) => makeRdvEventInput(rdv, theme)),
    ));

export const handleAddedAbs = (calendarApi?: CalendarApi) => (absList: Absence[]) => {
    absList.forEach((abs) => {
        calendarApi?.addEvent(makeAbsEventInput(abs), 'abs');
    });
};

export const handleAddedRdv = (
    calendarApi?: CalendarApi,
    theme?: Theme,
) => (rdvList: RendezVous[]) => {
    rdvList.forEach((rdv) => {
        calendarApi?.addEvent(makeRdvEventInput(rdv, theme), 'rdv');
    });
};

export const handleUpdatedAbs = (calendarApi?: CalendarApi) => (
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

export const handleUpdatedRdv = (calendarApi?: CalendarApi, theme?: Theme) => (
    updatedRdv: RendezVous,
    renewedRdv: RendezVous[],
) => {
    const rdvEvent = calendarApi?.getEventById(`rdv_${updatedRdv.id}`);
    rdvEvent?.setDates(updatedRdv.start, updatedRdv.end);
    rdvEvent?.setExtendedProp('data', updatedRdv);
    rdvEvent?.setProp('title', updatedRdv.patient.pseudo);
    if (updatedRdv.confirm) rdvEvent?.setProp('backgroundColor', theme?.palette.events.confirmedRdv);
    renewedRdv.forEach((rdv) => {
        calendarApi?.addEvent(makeRdvEventInput(rdv, theme), 'rdv');
    });
};

export const handleDeletedRdv = (calendarApi?: CalendarApi) => (
    rdvId: number,
) => calendarApi?.getEventById(`rdv_${rdvId}`)?.remove();

export const handleDeletedAbs = (calendarApi?: CalendarApi) => (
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

const Agenda: React.FC<Props> = () => {
    const calendarRef = useRef<FullCalendar>(null);
    const theme = useTheme();
    const [doctorSetting, setDoctorSetting] = useState<DoctorSetting>();
    const [eventClicked, setEventClicked] = useState<EventApi | null>();
    const [selectedDates, setSelectedDates] = useState<{start: Date, end: Date} | null >(null);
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

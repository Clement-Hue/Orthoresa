import React, { useCallback } from 'react';
import FullCalendar, { DateSelectArg, EventClickArg } from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import frLocale from '@fullcalendar/core/locales/fr';
import './calendar.scss';
import { useTheme } from '@mui/material';
import { EventApi, EventContentArg, EventInput } from '@fullcalendar/core';
import EventContent from './event-content';

const eventContent = (arg: EventContentArg) => (
    <EventContent event={arg.event} timeText={arg.timeText} />
);

const Calendar = React.forwardRef<FullCalendar, Props>(
    (
        {
            setSelectedDates, setEventClicked, getAbsences,
            getRendezVous,
        },
        ref,
    ) => {
        const theme = useTheme();
        const absEvents = useCallback((i: {start: Date, end: Date}) => (
            getAbsences?.(i.start, i.end)), [getAbsences]);
        const rdvEvents = useCallback((i: {start: Date, end: Date}) => (
            getRendezVous?.(i.start, i.end)), [getRendezVous]);
        const selectDates = useCallback((arg: DateSelectArg) => (
            setSelectedDates?.(arg)), [setSelectedDates]);
        const eventClick = useCallback(({ event } : EventClickArg) => (
            setEventClicked?.(event)
        ), [setEventClicked]);
        return (
            <FullCalendar
                ref={ref}
                eventTextColor="black"
                eventClassNames="event"
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth timeGridWeek timeGridDay listWeek',
                }}
                weekNumbers
                editable
                selectable
                selectMirror
                select={selectDates}
                eventClick={eventClick}
                eventContent={eventContent}
                eventSources={[{
                    id: 'rdv',
                    backgroundColor: theme.palette.events.rdv,
                    events: rdvEvents,
                },
                {
                    id: 'abs',
                    backgroundColor: theme.palette.events.abs,
                    events: absEvents,
                },
                ]}
                nowIndicator
                navLinks
                slotMinTime="07:00:00"
                slotMaxTime="20:00:00"
                slotDuration="00:15:00"
                hiddenDays={[0]}
                plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin]}
                initialView="timeGridWeek"
                fixedWeekCount={false}
                locales={[frLocale]}
            />
        );
    },
);

interface Props {
    setSelectedDates?: (v: ({start: Date, end: Date} | null)) => void
    setEventClicked?: (e: EventApi) => void
    getAbsences?: (start: Date, end: Date) => Promise<EventInput[]>
    getRendezVous?: (start: Date, end: Date) => Promise<EventInput[]>
}

export default Calendar;

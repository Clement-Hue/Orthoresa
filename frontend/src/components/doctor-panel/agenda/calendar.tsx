import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import frLocale from '@fullcalendar/core/locales/fr';
import './calendar.scss';
import { useTheme } from '@mui/material';
import {
    BusinessHoursInput, EventApi, EventContentArg, EventInput,
} from '@fullcalendar/core';
import moment from 'moment';
import EventContent from './event-content';

const eventContent = (arg: EventContentArg) => (
    <EventContent event={arg.event} timeText={arg.timeText} />
);

const Calendar = React.forwardRef<FullCalendar, Props>(
    (
        {
            setSelectedDates, setEventClicked, getAbsences,
            getRendezVous, businessHours, nbOpenWeek,
        },
        ref,
    ) => {
        const theme = useTheme();
        return (
            <FullCalendar
                ref={ref}
                eventTextColor="black"
                dayCellClassNames={({ isPast, date }) => (isPast
                || moment().add(nbOpenWeek, 'week').toDate() < date ? 'close-day' : '')}
                eventClassNames="event"
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth timeGridWeek timeGridDay listWeek',
                }}
                businessHours={businessHours}
                weekNumbers
                selectable
                selectMirror
                select={setSelectedDates}
                eventClick={({ event }) => setEventClicked?.(event)}
                eventContent={eventContent}
                eventSources={[{
                    id: 'rdv',
                    backgroundColor: theme.palette.events.rdv,
                    events: ({ start, end }) => getRendezVous?.(start, end),
                },
                {
                    id: 'abs',
                    backgroundColor: theme.palette.events.abs,
                    events: ({ start, end }) => getAbsences?.(start, end),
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
    businessHours?: BusinessHoursInput
    nbOpenWeek?: number
}

export default React.memo(Calendar);

import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import frLocale from '@fullcalendar/core/locales/fr';
import './calendar.scss';
import { useTheme } from '@mui/material';
import { EventApi, EventContentArg } from '@fullcalendar/core';
import EventContent from './event-content';

const absEvents = [
    {
        title: 'Vacance',
        start: '2022-04-04T08:00:00+00:00',
        end: '2022-04-04T08:30:00+00:00',
        extendedProps: {
            data: {
                start: '2022-04-04T08:00:00+00:00',
                end: '2022-04-04T08:30:00+00:00',
                id: 1,
                reason: 'Vacance',
            },
            type: 'abs',
        },
    },
];

const rdvEvents = [
    {
        title: 'Pierre Ninet',
        start: '2022-04-04T09:15:00+00:00',
        end: '2022-04-04T09:45:00+00:00',
        extendedProps: {
            data: {
                start: '2022-04-04T09:15:00+00:00',
                end: '2022-04-04T09:45:00+00:00',
                id: 1,
                comment: 'Patient récurrent',
                patient: { pseudo: 'Pierre Ninet', id: 1 },
                confirm: false,
                takeBy: 'Doctor',
            },
            type: 'rdv',
        },
    },
    {
        title: 'Michel Drucker',
        start: '2022-04-04T08:45:00+00:00',
        end: '2022-04-04T09:15:00+00:00',
        extendedProps: {
            data: {
                start: '2022-04-04T08:45:00+00:00',
                end: '2022-04-04T09:15:00+00:00',
                id: 2,
                comment: '',
                patient: { pseudo: 'Michel Drucker', id: 2 },
                confirm: true,
                takeBy: 'Patient',
            },
            type: 'rdv',
        },
    },
];

const eventContent = (arg: EventContentArg) => (
    <EventContent event={arg.event} timeText={arg.timeText} />
);

const Calendar: React.FC<Props> = ({ setSelectedDates, setEventClicked }) => {
    const theme = useTheme();
    return (
        <FullCalendar
            eventTextColor="black"
            eventClassNames="event"
            headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth timeGridWeek timeGridDay listWeek',
            }}
            weekNumbers
            selectable
            selectMirror
            select={setSelectedDates}
            eventClick={({ event }) => setEventClicked?.(event)}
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
};

interface Props {
    setSelectedDates?: (v: ({start: Date, end: Date} | null)) => void
    setEventClicked?: (e: EventApi) => void
}

export default Calendar;

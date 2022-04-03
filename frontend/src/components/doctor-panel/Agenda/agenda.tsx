import React, { useState } from 'react';
import Calendar from 'components/doctor-panel/Agenda/calendar';
import AddEventDialog from 'components/doctor-panel/Agenda/dialogs/add-event-dialog';
import EditRendezVousDialog from 'components/doctor-panel/Agenda/dialogs/edit-rendez-vous-dialog';
import EditAbsenceDialog from 'components/doctor-panel/Agenda/dialogs/edit-absence-dialog';
import { EventApi } from '@fullcalendar/core';

const Agenda: React.FC<Props> = () => {
    const [eventClicked, setEventClicked] = useState<EventApi | null>();
    const [selectedDates, setSelectedDates] = useState<{start: Date, end: Date} | null >(null);
    const handleCloseEditDialog = () => setEventClicked(null);

    return (
        <>
            <Calendar
                setSelectedDates={(dates) => setSelectedDates(dates)}
                setEventClicked={(e) => setEventClicked(e)}
            />
            <AddEventDialog
                open={selectedDates !== null}
                start={selectedDates?.start}
                end={selectedDates?.end}
                onClose={() => setSelectedDates(null)}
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

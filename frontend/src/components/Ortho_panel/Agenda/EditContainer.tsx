import React from 'react';
import { EventApi } from '@fullcalendar/core';
import { EditAbsContainer, EditRdvContainer } from './EditModal';
import {
    Type, ValidatedAbsData, ValidatedRdvData,
} from '#interfaces';

const EditContainer: React.FC<Props> = ({
    updateEvent, deleteEvent, closeModal, eventData, type,
    newEvent,
}) => (
    <>
        {{
            [Type.rdv]: <EditRdvContainer
                updateEvent={updateEvent}
                deleteEvent={deleteEvent}
                newEvent={newEvent}
                closeModal={closeModal}
                rdvData={eventData}
            />,
            [Type.abs]: <EditAbsContainer
                updateEvent={updateEvent}
                deleteEvent={deleteEvent}
                newEvent={newEvent}
                closeModal={closeModal}
                absData={eventData}
            />,
        }[type]}
    </>
);

interface Props {
    updateEvent: (data: ValidatedAbsData | ValidatedRdvData, type: Type) => void,
    closeModal: () => void,
    deleteEvent: ({ id }: { id: number }, type: Type) => void,
    newEvent: (data: ValidatedAbsData | ValidatedRdvData, type: Type) => void,
    type: Type,
    eventData: EventApi,
}


export default EditContainer;

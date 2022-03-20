import React from 'react';
import { EventApi } from '@fullcalendar/core';
import {
    Type, ValidatedAbsData, ValidatedRdvData,
} from 'types';
import { EditAbsContainer, EditRdvContainer } from './EditModal';

const EditContainer: React.FC<Props> = ({
    updateEvent, deleteEvent, closeModal, eventData, type,
    newEvent,
}) => {
    switch (type) {
    case Type.rdv:
        return (
            <EditRdvContainer
                updateEvent={updateEvent}
                deleteEvent={deleteEvent}
                newEvent={newEvent}
                closeModal={closeModal}
                rdvData={eventData}
            />
        );
    default:
        return (
            <EditAbsContainer
                updateEvent={updateEvent}
                deleteEvent={deleteEvent}
                newEvent={newEvent}
                closeModal={closeModal}
                absData={eventData}
            />
        );
    }
};

interface Props {
    updateEvent: (data: ValidatedAbsData | ValidatedRdvData, type: Type) => void,
    closeModal: () => void,
    deleteEvent: ({ id }: { id: number }, type: Type) => void,
    newEvent: (data: ValidatedAbsData | ValidatedRdvData, type: Type) => void,
    type: Type,
    eventData: EventApi,
}

export default EditContainer;

import React from 'react';
import PropTypes from 'prop-types';
import { EditAbsContainer, EditRdvContainer } from './EditModal';

function EditContainer({
    updateEvent, deleteEvent, closeModal, eventData, type,
    newEvent,
}) {
    return (
        <>
            {{
                rdv: <EditRdvContainer
                    updateEvent={updateEvent}
                    deleteEvent={deleteEvent}
                    newEvent={newEvent}
                    closeModal={closeModal}
                    rdvData={eventData}
                />,
                abs: <EditAbsContainer
                    updateEvent={updateEvent}
                    deleteEvent={deleteEvent}
                    newEvent={newEvent}
                    closeModal={closeModal}
                    absData={eventData}
                />,
            }[type]}
        </>
    );
}

EditContainer.propTypes = {
    type: PropTypes.string.isRequired,
    updateEvent: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    deleteEvent: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    eventData: PropTypes.objectOf(PropTypes.object).isRequired,
};

export default EditContainer;

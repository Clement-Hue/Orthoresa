import React from 'react';
import PropTypes from 'prop-types';
import { EditAbsContainer, EditRdvContainer } from './EditModal';

function EditContainer({
    updateEvent, deleteEvent, closeModal, rdvData, absData, type,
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
                    rdvData={rdvData}
                />,
                abs: <EditAbsContainer
                    updateEvent={updateEvent}
                    deleteEvent={deleteEvent}
                    newEvent={newEvent}
                    closeModal={closeModal}
                    absData={absData}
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
    rdvData: PropTypes.objectOf(PropTypes.object).isRequired,
    absData: PropTypes.objectOf(PropTypes.object).isRequired,
};

export default EditContainer;

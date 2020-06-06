import React, { useState } from 'react';
import PropTypes from 'prop-types';
import * as api from '#api';
import AbsenceForm from '../share/AbsenceForm';
import { validateAbs, useFormValidation } from '#helper';

function AddAbsContainer({
    dateDebut, dateFin, heureDebut, heureFin, newEvent, closeModal,
}) {
    const [errors, setErrors] = useState({});
    const {
        values, handleInputChange, handleSubmit,
    } = useFormValidation({
        dateDebut, dateFin, heureFin, heureDebut, raison: '',
    }, setErrors, validateAbs, async (data) => {
        const newAbs = await api.createAbs(data).then((res) => res.data);
        newEvent(newAbs, 'abs');
        closeModal();
    });

    return (
        <AbsenceForm
            type="add"
            values={values}
            errors={errors}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
        />
    );
}

AddAbsContainer.propTypes = {
    closeModal: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    dateDebut: PropTypes.string.isRequired,
    dateFin: PropTypes.string.isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};

export default AddAbsContainer;

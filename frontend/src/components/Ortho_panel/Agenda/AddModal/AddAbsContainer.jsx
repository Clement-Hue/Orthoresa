import React, { useState } from 'react';
import PropTypes from 'prop-types';
import * as api from '#api';
import AbsenceForm from '../share/AbsenceForm';
import { validateAbs, formatServError } from '#helper';

function AddAbsContainer({
    dateDebut, dateFin, heureDebut, heureFin, newEvent, closeModal,
}) {
    const [values, setValues] = useState({
        dateDebut, dateFin, heureFin, heureDebut, raison: '',
    });
    const [errors, setErrors] = useState({});

    function handleInputChange(e) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    /**
     * Créer une absence dans la base de donnée ou émet une erreur en cas de chevauchement
     * @param  {} data: donnée à envoyé à la Base de donnée
     */
    function createAbsence(data) {
        api.createAbs(data)
            .then((response) => {
                const newAbs = response.data;
                newEvent(newAbs, 'abs');
                closeModal();
            })
            .catch((err) => {
                setErrors(formatServError(err));
            });
    }

    function handleSubmit(e) {
        e.preventDefault();
        const { err, data } = validateAbs(values);
        if (err) setErrors(err);
        else createAbsence(data);
    }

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

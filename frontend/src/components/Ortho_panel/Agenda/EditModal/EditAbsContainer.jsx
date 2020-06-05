import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { DialogTitle } from '@material-ui/core';
import moment from 'moment';
import * as api from '#api';
import AbsenceForm from '../share/AbsenceForm';
import { validateAbs, formatServError } from '#helper';


function EditAbsContainer({
    absData, newEvent, closeModal, deleteEvent, updateEvent,
}) {
    const [values, setValues] = useState({
        dateDebut: moment(absData.start).format('YYYY-MM-DD'),
        dateFin: moment(absData.end).format('YYYY-MM-DD'),
        heureDebut: moment(absData.start).format('HH:mm'),
        heureFin: moment(absData.end).format('HH:mm'),
        raison: absData.title, // le title c'est la raison pour une absence
        absId: absData.id.split('-')[0],
    });

    function handleInputChange(e) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    const [errors, setErrors] = useState({});

    /**
     * Supprime l'absence
     */
    function handelDelete() {
        api.deleteAbs(values.absId)
            .then(() => {
                deleteEvent({ id: values.absId }, 'abs');
                closeModal();
            }).catch((err) => {
                setErrors(formatServError(err));
            });
    }

    /**
     * Duplique l'absence la semaine porchaine
     */
    function renewAbs() {
        api.renewAbs(values.absId)
            .then((response) => {
                const newAbs = response.data;
                newEvent(newAbs, 'abs');
                closeModal();
            }).catch((err) => {
                setErrors(formatServError(err));
            });
    }

    /**
     * Met à jour l'absence dans la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     */
    function modifAbs(data) {
        api.updateAbs(values.absId, data)
            .then((response) => {
                const updatedAbs = response.data;
                updateEvent(updatedAbs, 'abs');
                closeModal();
            }).catch((err) => {
                setErrors(formatServError(err));
            });
    }

    function handleSubmit(e) {
        e.preventDefault();
        const { err, data } = validateAbs(values);
        if (err) setErrors(err);
        else modifAbs(data);
    }

    return (
        <>
            <DialogTitle>
                Modifier l'absence
            </DialogTitle>
            <AbsenceForm
                type="edit"
                values={values}
                errors={errors}
                handleExtraButton={renewAbs}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
                handleDelete={handelDelete}
            />
        </>
    );
}

EditAbsContainer.propTypes = {
    updateEvent: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    deleteEvent: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    absData: PropTypes.shape({
        start: PropTypes.instanceOf(Date),
        end: PropTypes.instanceOf(Date),
        title: PropTypes.string,
        id: PropTypes.string,
    }).isRequired,
};

export default EditAbsContainer;

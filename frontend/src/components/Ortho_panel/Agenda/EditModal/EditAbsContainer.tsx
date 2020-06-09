import React, { useState } from 'react';
import { DialogTitle } from '@material-ui/core';
import moment from 'moment';
import { EventApi } from '@fullcalendar/core';
import * as api from '#api';
import AbsenceForm from '../share/AbsenceForm';
import { validateAbs, formatServError, useFormValidation } from '#helper';
import {
    AbsData, ValidatedAbsData, Mode, Type,
} from '#interfaces';


const EditAbsContainer: React.FC<Props> = ({
    absData, newEvent, closeModal, deleteEvent, updateEvent,
}) => {
    const [errors, setErrors] = useState({});
    const absId = Number(absData.id.split('-')[0]);
    const initValues: AbsData = {
        dateDebut: moment(absData.start).format('YYYY-MM-DD'),
        dateFin: moment(absData.end).format('YYYY-MM-DD'),
        heureDebut: moment(absData.start).format('HH:mm'),
        heureFin: moment(absData.end).format('HH:mm'),
        raison: absData.title, // le title c'est la raison pour une absence
    };
    const { values, handleInputChange, handleSubmit } = useFormValidation(initValues,
        setErrors, validateAbs, async (data) => {
            if (!data) return;
            const updatedAbs = await api.updateAbs(absId, data).then((res) => res.data);
            updateEvent(updatedAbs, Type.abs);
            closeModal();
        });

    /**
     * Supprime l'absence
     */
    function handelDelete() {
        api.deleteAbs(absId)
            .then(() => {
                deleteEvent({ id: absId }, Type.abs);
                closeModal();
            }).catch((err) => {
                setErrors(formatServError(err));
            });
    }

    /**
     * Duplique l'absence la semaine porchaine
     */
    function renewAbs() {
        api.renewAbs(absId)
            .then((response) => {
                const newAbs: ValidatedAbsData = response.data;
                newEvent(newAbs, Type.abs);
                closeModal();
            }).catch((err) => {
                setErrors(formatServError(err));
            });
    }

    return (
        <>
            <DialogTitle>
                Modifier l'absence
            </DialogTitle>
            <AbsenceForm
                handleExtraButton={renewAbs}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
                handleDelete={handelDelete}
                mode={Mode.edit}
                values={values}
                errors={errors}
            />
        </>
    );
};

interface Props {
    absData: EventApi,
    updateEvent: (data: ValidatedAbsData, type: Type) => void,
    closeModal: () => void,
    deleteEvent: ({ id }: { id: number }, type: Type) => void,
    newEvent: (data: ValidatedAbsData, type: Type) => void,
}

export default EditAbsContainer;

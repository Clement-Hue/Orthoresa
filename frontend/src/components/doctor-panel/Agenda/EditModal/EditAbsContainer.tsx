import React, { useState } from 'react';
import { DialogTitle } from '@mui/material';
import moment from 'moment';
import { EventApi } from '@fullcalendar/core';
import
{
    AbsData, ValidatedAbsData, Mode, Type,
} from 'types';
import * as api from 'api';
import { validateAbs, formatServError, useFormValidation } from 'helper';
import AbsenceForm from '../share/AbsenceForm';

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
    const { values, handleInputChange, handleSubmit } = useFormValidation(
        initValues,
        setErrors,
        validateAbs,
        async (data) => {
            if (!data) return;
            const updatedAbs = await api.updateAbs(absId, data);
            updateEvent(updatedAbs, Type.abs);
            closeModal();
        },
    );

    /**
     * Supprime l'absence
     */
    const handelDelete = () => {
        api.deleteAbs(absId)
            .then(() => {
                deleteEvent({ id: absId }, Type.abs);
                closeModal();
            }).catch((err) => {
                setErrors(formatServError(err));
            });
    };

    /**
     * Duplique l'absence la semaine porchaine
     */
    const renewAbs = async (nbRenew: number) => {
        try {
            const listAbs = await api.renewAbs(absId, nbRenew);
            listAbs.forEach((newAbs) => {
                newEvent(newAbs, Type.abs);
            });
            closeModal();
        } catch (err) { setErrors(formatServError(err)); }
    };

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
    deleteEvent: ({ id }: { id: number; }, type: Type) => void,
    newEvent: (data: ValidatedAbsData, type: Type) => void,
}

export default EditAbsContainer;

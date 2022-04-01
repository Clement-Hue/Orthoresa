import React, { useState } from 'react';
import * as api from 'api';
import {
    AbsData, ErrorAbs, ValidatedAbsData, Type, Mode,
} from 'types';
import { validateAbs, useFormValidation } from 'helper';
import { AbsenceForm } from '../share';

const AddAbsContainer: React.FC<Props> = ({
    dateDebut, dateFin, heureDebut, heureFin, newEvent, closeModal,
}: Props) => {
    const [errors, setErrors] = useState<ErrorAbs>({});
    const initValues: AbsData = {
        start: dateDebut, dateFin, heureFin, heureDebut, raison: '',
    };
    const {
        values, handleInputChange, handleSubmit,
    } = useFormValidation(initValues, setErrors, validateAbs, async (data) => {
        if (!data) return;
        const newAbs = await api.createAbs(data);
        newEvent(newAbs, Type.abs);
        closeModal();
    });

    return (
        <AbsenceForm
            mode={Mode.add}
            values={values}
            errors={errors}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
        />
    );
};

interface Props {
    closeModal: () => void,
    newEvent: (data: ValidatedAbsData, type: Type) => void,
    dateDebut: string,
    dateFin: string,
    heureDebut: string,
    heureFin: string,
}

export default AddAbsContainer;

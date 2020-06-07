import * as React from 'react';
import * as api from '#api';
import AbsenceForm from '../share/AbsenceForm';
import { validateAbs, useFormValidation } from '#helper';

function AddAbsContainer({
    dateDebut, dateFin, heureDebut, heureFin, newEvent, closeModal,
}: Props): JSX.Element {
    const [errors, setErrors] = React.useState({});
    const {
        values, handleInputChange, handleSubmit,
    } = useFormValidation({
        dateDebut, dateFin, heureFin, heureDebut, raison: '',
    }, setErrors, validateAbs, async (data: api.AbsData) => {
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

interface Props {
    dateDebut: string,
    dateFin: string,
    heureDebut: string,
    heureFin: string,
    closeModal: Function,
    newEvent: Function,
}


export default AddAbsContainer;

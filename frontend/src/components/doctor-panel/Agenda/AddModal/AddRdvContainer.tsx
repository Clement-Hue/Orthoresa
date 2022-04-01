import React, { useState, useEffect } from 'react';
import * as api from 'api';
import {
    RdvData, ValidatedRdvData, Type, Mode, ErrorRdv, Patient,
} from 'types';
import { validateRdv, useFormValidation } from 'helper';
import RendezVousForm from '../share/RendezVousForm';

const AddRdvContainer: React.FC<Props> = ({
    date, heureDebut, heureFin, newEvent, closeModal,
}: Props) => {
    const [errors, setErrors] = useState<ErrorRdv>({});
    const [listPatient, setListPatient] = useState<Patient[]>([]);
    const initValues: RdvData = {
        date, heureDebut, heureFin, patient: 0, comment: '', confirm: true,
    };
    const {
        handleSubmit, handleInputChange, handleSwitch, values, loading,
    } = useFormValidation(initValues, setErrors, validateRdv({ mode: Mode.add }), async (data) => {
        if (!data) return;
        const newRdv = await api.createRdv({ ...data, patient: Number(data.patient) });
        newEvent({ ...newRdv, patient: newRdv.patient.id }, Type.rdv);
        closeModal();
    });

    useEffect(() => {
        (async () => {
            const listPatientActived = await api.getActivatePatient();
            setListPatient(listPatientActived);
        })();
    }, []);

    return (
        <RendezVousForm
            buttonText="Ajouter"
            handleSubmit={handleSubmit}
            handleSwitch={handleSwitch}
            handleInputChange={handleInputChange}
            listPatient={listPatient}
            errors={errors}
            loading={loading}
            alertMail={values.confirm}
            values={values}
        />
    );
};

interface Props {
    closeModal: () => void,
    newEvent: (data: ValidatedRdvData, type: Type) => void,
    date: string,
    heureDebut: string,
    heureFin: string,
}

export default AddRdvContainer;

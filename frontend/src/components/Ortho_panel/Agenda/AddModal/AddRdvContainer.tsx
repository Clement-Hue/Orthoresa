import React, { useState, useEffect } from 'react';
import * as api from '#api';
import RendezVousForm from '../share/RendezVousForm';
import {
    RdvData, ValidatedRdvData, Type, Mode, ErrorRdv, PatientData,
} from '#types';
import { validateRdv, useFormValidation } from '#helpers';

const AddRdvContainer: React.FC<Props> = ({
    date, heureDebut, heureFin, newEvent, closeModal,
}: Props) => {
    const [errors, setErrors] = useState<ErrorRdv>({});
    const [listPatient, setListPatient] = useState<PatientData[]>([]);
    const initValues: RdvData = {
        date, heureDebut, heureFin, patient: 0, commentaire: '', confirme: true,
    };
    const {
        handleSubmit, handleInputChange, handleSwitch, values, loading,
    } = useFormValidation(initValues, setErrors, validateRdv({ mode: Mode.add }), async (data) => {
        if (!data) return;
        const newRdv = await api.createRdv(data);
        newEvent(newRdv, Type.rdv);
        closeModal();
    });

    useEffect(() => {
        (async () => {
            const listPatientActived = await api.getPatientsActive();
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
            alertMail={values.confirme}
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

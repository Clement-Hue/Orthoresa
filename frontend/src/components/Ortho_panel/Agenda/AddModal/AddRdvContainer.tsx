import React, { useState, useEffect } from 'react';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { ThunkDispatch } from 'redux-thunk';
import * as api from '#api';
import * as actionsAlerte from '#actions/alerte';
import RendezVousForm from '../share/RendezVousForm';
import {
    RdvData, ValidatedRdvData, Type, Mode, ErrorRdv, PatientActive,
} from '#types';
import { validateRdv, useFormValidation } from '#helpers';
import { AppActions } from '#components/store/types/actions';


const AddRdvContainer: React.FC<Props> = ({
    date, heureDebut, heureFin, newEvent, closeModal, newRdvPlusOne,
}: Props) => {
    const [errors, setErrors] = useState<ErrorRdv>({});
    const [listPatient, setListPatient] = useState<PatientActive[]>([]);
    const initValues: RdvData = {
        date, heureDebut, heureFin, patientId: 0, commentaire: '', confirme: true,
    };
    const {
        handleSubmit, handleInputChange, handleSwitch, values, loading,
    } = useFormValidation(initValues, setErrors, validateRdv({ mode: Mode.add }), async (data) => {
        if (!data) return;
        const newRdv = await api.createRdv(data);
        newEvent(newRdv, Type.rdv);
        const today = new Date();
        if (data.debut >= today && data.confirme === false) newRdvPlusOne();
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

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    newRdvPlusOne: bindActionCreators(actionsAlerte.newRdvPlusOne, dispatch),
});

interface Props {
    closeModal: () => void,
    newEvent: (data: ValidatedRdvData, type: Type) => void,
    newRdvPlusOne: () => void,
    date: string,
    heureDebut: string,
    heureFin: string,
}


export default connect(null, mapDispatchToProps)(AddRdvContainer);

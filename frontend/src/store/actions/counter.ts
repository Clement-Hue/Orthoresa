import { Patient, RendezVous } from 'types';
import {
    ActivatePatientAction, CounterAction, SetNewPatientListAction, SetNewRdvListAction,
} from 'store/types/actions';

export const setNewPatientList = (patients: Patient[]): SetNewPatientListAction => ({
    type: CounterAction.SET_NEW_PATIENT_LIST,
    payload: patients,
});

export const setNewRdvList = (rdv: RendezVous[]): SetNewRdvListAction => ({
    type: CounterAction.SET_NEW_RDV_LIST,
    payload: rdv,
});

export const activatePatient = (patient: Patient): ActivatePatientAction => ({
    type: CounterAction.ACTIVATE_PATIENT,
    payload: patient,
});

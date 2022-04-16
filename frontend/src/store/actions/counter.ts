import { Patient, RendezVous } from 'types';
import {
    ActivatePatientAction,
    UpdateRdvAction,
    CounterAction,
    DeleteRdvAction,
    SetNewPatientListAction,
    SetNewRdvListAction,
} from 'store/types/actions';

export const setNewPatientList = (patients: Patient[]): SetNewPatientListAction => ({
    type: CounterAction.SET_NEW_PATIENT_LIST,
    payload: patients ?? [],
});

export const setNewRdvList = (rdv: RendezVous[]): SetNewRdvListAction => ({
    type: CounterAction.SET_NEW_RDV_LIST,
    payload: rdv ?? [],
});

export const activatePatient = (patient: Patient): ActivatePatientAction => ({
    type: CounterAction.ACTIVATE_PATIENT,
    payload: patient,
});

export const updateRdv = (rdv: RendezVous): UpdateRdvAction => ({
    type: CounterAction.UPDATE_RDV,
    payload: rdv,
});

export const deleteRdv = (rdv: RendezVous): DeleteRdvAction => ({
    type: CounterAction.DELETE_RDV,
    payload: rdv,
});

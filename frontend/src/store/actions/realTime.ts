import { Patient, RendezVous, CancelledRdvData } from 'types';
import {
    CancelledRdvAction, NewPatientAction, NewRdvAction, RealTimeAction,
} from 'store/types/actions';

export const newRdv = (data: RendezVous): NewRdvAction => ({
    type: RealTimeAction.NEW_RDV,
    payload: data,
});

export const cancelledRdv = (data: CancelledRdvData): CancelledRdvAction => ({
    type: RealTimeAction.CANCELLED_RDV,
    payload: data,
});

export const newPatient = (data: Patient): NewPatientAction => ({
    type: RealTimeAction.NEW_PATIENT,
    payload: data,
});

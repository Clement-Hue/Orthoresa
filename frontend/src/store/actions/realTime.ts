import { Patient, RendezVous, CancelledRdvData } from 'types';
import { RealTimeAction } from 'store/types/actions';

export const newRdv = (data: RendezVous) => ({
    type: RealTimeAction.NEW_RDV,
    payload: data,
});

export const cancelledRdv = (data: CancelledRdvData) => ({
    type: RealTimeAction.CANCELLED_RDV,
    payload: data,
});

export const newPatient = (data: Patient) => ({
    type: RealTimeAction.NEW_PATIENT,
    payload: data,
});

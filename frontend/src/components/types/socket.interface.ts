import { PatientData } from './patient.interface';

export interface Socket {
    event?: SocketEvent,
    counters?: {rdv: number, patient: number}
}
export interface SocketRdvData extends Socket{
    id: number,
    debut: Date,
    fin: Date,
    commentaire: string,
    confirme: boolean,
    patient: string,
    raison: string,
}

export interface SocketPatientData extends Socket {
    patient: PatientData,
}

export enum SocketEvent {
    RDV_CANCELED = 'RDV_CANCELED',
    RDV_CREATED = 'RDV_CREATED',
    NEW_PATIENT = 'NEW_PATIENT',
}

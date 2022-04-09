import { Patient } from './patient.interface';

export interface Socket {
    event?: SocketEvent,
    counters?: {rdv: number, patient: number}
}

export interface SocketRdvData extends Socket{
    id: number,
    start: Date,
    end: Date,
    comment: string,
    confirm: boolean,
    patient: { id: number, pseudo: string }
    reason: string,
}

export interface SocketPatientData extends Socket {
    patient: Patient,
}

export enum SocketEvent {
    RDV_CANCELED = 'RDV_CANCELED',
    RDV_CREATED = 'RDV_CREATED',
    NEW_PATIENT = 'NEW_PATIENT',
}

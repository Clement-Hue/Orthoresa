import { Event } from './event.interface';

export interface RendezVous extends Event {
    confirm: boolean
    patient: {
        id: number
        firstname: string
        lastname: string
    }
    takeBy: 'Doctor' | 'Patient'
    comment: string
}

export interface CancelledRdvData extends RendezVous {
    reason: string
}

export interface AddRdvData {
    start: Date
    end: Date
    confirm: boolean
    comment: string
    patient: number
}
export interface UpdateRdvData {
    start: Date
    end: Date
    confirm: boolean
    comment?: string
    reason?: string
}

export interface Reservation {
    id: number,
    start: Date
    end: Date
    confirm: boolean,
    takeBy: 'Doctor' | 'Patient'
}

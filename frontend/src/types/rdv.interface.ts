interface BaseRdv {
    id?: number
    reason?: string // raison d'un changement d'horaire
    comment: string,
    confirm: boolean,
    patient?: number,
    pseudo?: string,
    takeBy?: 'Doctor' | 'Patient',
}

export interface RdvData extends BaseRdv {
    date: string,
    heureDebut: string,
    heureFin: string,
}

export interface RendezVous {
    start: string
    end: string
    confirm: boolean
    id: number
    patient: {
        id: number
        pseudo: string
    }
    takeBy: 'Doctor' | 'Patient'
    comment: string
}

export interface AddRdvData {
    start: string
    end: string
    confirm: boolean
    comment: string
    patient: number
}
export interface UpdateRdvData {
    start: string
    end: string
    confirm: boolean,
    comment?: string
    reason?: string
}

export interface ValidatedRdvData extends BaseRdv{
    start: Date
    end: Date
    confirm: boolean
    comment: string
    reason?: string
}

export interface Reservation {
    id: number,
    start: Date
    end: Date
    confirm: boolean,
    takeBy: 'Doctor' | 'Patient'
}

export interface ErrorRdv {
    [key:string]: string | undefined,
    date?: string,
    patient?: string,
}

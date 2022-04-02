interface Event {
    id?: number
    start: Date
    end: Date
}

export interface Absence {
    id: number
    start: string
    end: string
    reason?: string
}

export interface AbsData {
    start: string,
    dateFin: string,
    heureDebut: string,
    heureFin: string,
    raison?: string
}
export interface AddAbsData {
    start: string
    end: string
    reason?: string
}

export interface UpdateAbsData {
    start: string
    end: string
    reason?: string
}

export interface ValidatedAbsData extends Event {
    reason: string,
}

export interface ErrorAbs {
    [key:string]: string | undefined,
    date?: string,
    raison?: string,
}

interface Event {
    id?: number
    start: Date
    end: Date
}

export interface AbsData {
    dateDebut: string,
    dateFin: string,
    heureDebut: string,
    heureFin: string,
    raison?: string
}


export interface ValidatedAbsData extends Event {
    reason: string,
}

export interface ErrorAbs {
    [key:string]: string | undefined,
    date?: string,
    raison?: string,
}

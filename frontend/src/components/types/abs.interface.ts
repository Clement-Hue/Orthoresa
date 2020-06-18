export interface AbsData {
    dateDebut: string,
    dateFin: string,
    heureDebut: string,
    heureFin: string,
    raison?: string
}

export interface ValidatedAbsData {
    debut: Date,
    fin: Date,
    raison: string,
    id?: number,
}


export interface ErrorAbs {
    [key:string]: string | undefined,
    date?: string,
    raison?: string,
}

export interface BaseRdv {
    raison?: string
    patient?: string,
    commentaire: string,
    confirme: boolean,
    prisPar?: 'Ortho' | 'Patient',
}

export interface RdvData extends BaseRdv {
    date: string,
    heureDebut: string,
    heureFin: string,
}

export interface ValidatedRdvData extends BaseRdv{
    debut: Date,
    fin: Date,
    raison: string,
    id?: number,
}

export interface ErrorRdv {
    [key:string]: string | undefined,
    date?: string,
    patient?: string,
}

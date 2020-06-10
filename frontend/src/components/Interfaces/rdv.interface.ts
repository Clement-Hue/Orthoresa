export interface BaseRdv {
    raison?: string // raison d'un changement d'horaire
    commentaire: string,
    confirme: boolean,
    patientId?: number,
    pseudo?: string,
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

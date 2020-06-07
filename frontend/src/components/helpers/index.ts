export * from './constants';
declare module '#helper' {
    export function validateAbs(data: AbsData): {err: ErrorAbs, data: ValidatedAbsData};
    export function validateRdv(data: RdvData): {err: ErrorRdv, data: ValidatedRdvData};
    export function useFormValidation(
        initialState: object, setErrors: Function, validator: Function, apiCall: Function
        ): { handleSwitch: Function, handleInputChange: Function,
             handleSubmit: Function, loading: boolean, values: object};
}


export interface AbsData {
    dateDebut: string,
    dateFin: string,
    heureDebut: string,
    heureFin: string,
    raison?: string
}

export interface RdvData {
    dateDebut: string,
    dateFin: string,
    heureDebut: string,
    heureFin: string,
    raison?: string
    patient?: string,
    commentaire: string,
    confirme: boolean,
}

export interface ValidatedRdvData {
    debut: Date,
    fin: Date,
    patient: string,
    commentaire: string,
    confirme: boolean,
    raison: string,
}

export interface ValidatedAbsData {
    debut: Date,
    fin: Date,
}

export interface ErrorRdv {
    date?: string,
    patient?: string,
}

export interface ErrorAbs {
    date?: string,
}

export interface ValidatedDetailsPatientData {
    rdvDuration?: string,
    pseudo?: string,
}

export interface PatientData {
    id: number,
    pseudo: string,
    rdvDuration: string,
    isActive: boolean,
    email: string,
    numeroTel: number,
}

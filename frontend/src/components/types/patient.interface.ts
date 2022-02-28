export interface ValidatedDetailsPatientData {
    rdvDuration?: string
    pseudo?: string
}

export interface Patient {
    id: number
    firstname: string
    lastname: string
    pseudo: string
    rdvDuration: string
    isActive: boolean
    email: string
    phoneNumber: number
}

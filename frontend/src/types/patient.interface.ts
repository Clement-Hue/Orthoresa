export interface ValidatedDetailsPatientData {
    rdvDuration?: string
    pseudo?: string
}

export interface Patient {
    id: number
    firstname: string
    lastname: string
    pseudo: string
    rdvDuration: number
    isActive: boolean
    email: string
    phoneNumber?: string
}

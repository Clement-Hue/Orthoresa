export interface UpdatePatientData {
    rdvDuration?: string
    firstname?: string
    lastname?: string
}

export interface Patient {
    id: number
    firstname: string
    lastname: string
    rdvDuration: number
    isActive: boolean
    email: string
    phoneNumber?: string
}

export interface CreatePatientData {
    firstname: string
    lastname: string
    email: string
    phoneNumber?: string
}

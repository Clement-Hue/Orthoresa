export interface RegistrationData {
    lastname: string
    firstname: string
    email: string
    phoneNumber?: string
    oldPassword? :string
    password?: string
    confirmPassword?: string
    doctorId?: number
}

export interface User {
    firstname: string
    lastname: string
    email: string
    phoneNumber?: string
    isActive: boolean
    id: number
}

export interface UpdateUserData {
    firstname: string
    lastname: string
    email: string
    phoneNumber?: string
}

export interface Doctor extends User {
}

export interface ResetPasswordData {
    password: string,
    token: string,
}

export interface LoginData {
    email: string
    password: string
}

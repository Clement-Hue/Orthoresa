export interface RegistrationData {
    lastname?: string,
    firstname?: string,
    email?: string,
    phoneNumber?: string,
    oldPassword? :string
    password?: string,
    confirmPassword?: string,
    doctorId?: number,
}

export interface User {
    firstname: string
    lastname: string
    email: string
    phoneNumber: string
    isActive: boolean
    id: number
}

export interface UpdateUserData {
    firstname: string
    lastname: string
    email: string
    phoneNumber: string
}

export interface CreatePatientData {
    firstname: string
    lastname: string
    email: string
    phoneNumber: string
}

export interface Doctor extends User {
}

export interface ResetPasswordData {
    password: string,
    token: string,
}

export interface ErrorUser {
    [key:string]: string | undefined,
    confirmPassword?: string,
    oldPassword?: string,
    password?: string,
    email?: string,
    nom?: string,
    prenom?: string
}

export enum UserField {
    NOM = 'nom',
    PRENOM = 'prenom',
    PASSWORD = 'password',
    EMAIL = 'email',
    CONFIRM_PASSWORD = 'confirmPassword',
    ORTHO = 'ortho',
    NUMERO_TEL = 'numeroTel'
}

export enum PasswordField {
    PASSWORD = 'password',
    OLD_PASSWORD = 'oldPassword',
    CONFIRM_PASSWORD = 'confirmPassword',
}

export interface LoginData {
    email: string
    password: string
}

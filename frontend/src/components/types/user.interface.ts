export interface UserData {
    nom?: string,
    prenom?: string,
    email?: string,
    numeroTel?: string,
    oldPassword? :string
    password?: string,
    confirmPassword?: string,
    orthoId?: number,
}

export interface OrthoData {
    id: number,
    nom: string,
    prenom: string,
}

export interface ResetPasswordData {
    password: string,
    uid: string,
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

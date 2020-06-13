export interface UserData {
    nom: string,
    prenom: string,
    email: string,
    numeroTel?: string,
    password?: string,
    ortho?: string,
}

export interface ResetPasswordData {
    password: string,
    uid: string,
    token: string,
}

export interface ErrorUser {
    [key:string]: string | undefined,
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

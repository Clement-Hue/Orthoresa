export interface ValidatedUserData {
    nom: string,
    prenom: string,
    email: string,
    numeroTel: string,
    password?: string,
    ortho?: string,
}

export interface ResetPasswordData {
    password: string,
    uid: string,
    token: string,
}

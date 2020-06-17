import axios from 'axios';
import axiosAuth from '#components/Axios';
import { UserData, ResetPasswordData, OrthoData } from '#types';

export async function updateUser(data: UserData): Promise<Pick<UserData, 'nom'|'prenom'|'email'| 'numeroTel'>> {
    return axiosAuth.put('/auth/user/update/', { ...data, numero_tel: data.numeroTel })
        .then((res) => ({ ...res.data, numeroTel: res.data.numero_tel }));
}


export async function changePassword({ oldPassword, password }:
     {oldPassword: string, password: string}) {
    return axiosAuth.put('/auth/user/change_password/',
        { old_password: oldPassword, new_password: password });
}

export async function getUserData(): Promise<Pick<UserData, 'nom'|'prenom'|'email'| 'numeroTel'>> {
    return axiosAuth.get('/auth/user/').then((res) => ({ ...res.data, numeroTel: res.data.numero_tel }));
}

export async function deleteCompte() {
    return axiosAuth.delete('/auth/user/supprime');
}

export async function initResetPassword({ email } : { email: string }) {
    return axios.post('/auth/initiate_reset_password/', { email });
}

export async function resetPassword(data: ResetPasswordData) {
    return axios.post('/auth/reset_password/', data);
}

export async function inscription(data: UserData, ortho = false) {
    let url = '/auth/registration/';
    if (ortho) {
        url = '/auth/registration/ortho/';
    }
    return axios.post(url, { ...data, numero_tel: data.numeroTel, ortho: data.orthoId });
}

export async function getListOrtho(): Promise<OrthoData[]> {
    return axios.get('/auth/liste_ortho/').then((res) => res.data);
}

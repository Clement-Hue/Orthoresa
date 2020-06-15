import axios from 'axios';
import axiosAuth from '#components/Axios';
import { UserData, ResetPasswordData, OrthoData } from '#interfaces';

export async function updateUser(data: UserData) {
    return axiosAuth.put('/auth/user/update/', { ...data, numero_tel: data.numeroTel });
}


export async function changePassword({ oldPassword, newPassword }:
     {oldPassword: string, newPassword: string}) {
    return axiosAuth.put('/auth/user/change_password/',
        { old_password: oldPassword, new_password: newPassword });
}

export async function getUserData() {
    return axiosAuth.get('/auth/user/');
}

export async function deleteCompte() {
    return axiosAuth.delete('/auth/user/supprime');
}

export async function initResetPassword(email: string) {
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

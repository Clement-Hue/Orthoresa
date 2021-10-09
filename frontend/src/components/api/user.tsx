import axios from 'axios';
import axiosAuth from '#components/Axios';
import { UserData, ResetPasswordData, OrthoData } from '#types';

export async function updateUser(data: UserData): Promise<Pick<UserData, 'nom'|'prenom'|'email'| 'numeroTel'>> {
    return axiosAuth.put('/auth/user/update/', data).then((res) => res.data);
}

export async function changePassword({ oldPassword, password }:
     {oldPassword: string, password: string}) {
    return axiosAuth.put('/auth/user/change_password/', { oldPassword, newPassword: password });
}

export async function getUserData(): Promise<Pick<UserData, 'nom'|'prenom'|'email'| 'numeroTel'>> {
    return axiosAuth.get('/auth/user/').then((res) => res.data);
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
    let url = '/patients/registration/';
    if (ortho) {
        url = '/auth/registration/ortho/';
    }
    return axios.post(url, { ...data, ortho: data.orthoId });
}

export async function getListOrtho(): Promise<OrthoData[]> {
    return axios.get('/auth/liste_ortho/').then((res) => res.data);
}

import axios from 'axios';
import axiosAuth from '#components/Axios';
import {
    UserData, ResetPasswordData, OrthoData, LoginData,
} from '#types';

export async function updateUser(data: UserData): Promise<Pick<UserData, 'nom'|'prenom'|'email'| 'numeroTel'>> {
    return axiosAuth.put('/api/users/me/', data).then((res) => res.data);
}

export async function changePassword({ oldPassword, password }:
     {oldPassword: string, password: string}) {
    return axiosAuth.post('/api/users/me/change_password/', { oldPassword, password });
}

export async function getUserData(): Promise<Pick<UserData, 'nom'|'prenom'|'email'| 'numeroTel'>> {
    return axiosAuth.get('/api/users/me/').then((res) => res.data);
}

export async function deleteCompte() {
    return axiosAuth.delete('/api/users/me/');
}

export async function initResetPassword({ email } : { email: string }) {
    return axios.post('/api/auth/forget_password/', { email });
}

export async function resetPassword(data: ResetPasswordData) {
    return axios.post('/api/auth/reset_password/', data);
}

export async function inscription(data: UserData, ortho = false) {
    let url = '/api/patients/registration/';
    if (ortho) {
        url = '/api/orthos/registration/';
    }
    return axios.post(url, { ...data, ortho: data.orthoId });
}

export async function getListOrtho(): Promise<OrthoData[]> {
    return axios.get('/api/orthos/').then((res) => res.data);
}

export async function login(data: LoginData): Promise<{isOrtho: boolean,
access: string, refresh: string}> {
    return axios.post('/api/auth/', data).then((res) => res.data);
}

import axios from 'axios';
import axiosAuth from 'components/Axios';
import {
    RegistrationData, ResetPasswordData, Doctor, LoginData, UpdateUserData, User, UserType,
} from 'types';

export async function updateUser(data: UpdateUserData): Promise<User> {
    return axiosAuth.put('/api/users/me/', data).then((res) => res.data);
}

export async function changePassword({ oldPassword, password }:
     {oldPassword: string, password: string}) {
    return axiosAuth.post('/api/users/me/change-password/', { oldPassword, password });
}

export async function getUserInfo(): Promise<User> {
    return axiosAuth.get('/api/users/me/').then((res) => res.data);
}

export async function deleteAccount() {
    return axiosAuth.delete('/api/users/me/');
}

export async function forgetPassword({ email } : { email: string }) {
    return axios.post('/api/auth/forget-password/', { email });
}

export async function resetPassword(data: ResetPasswordData) {
    return axios.post('/api/auth/reset-password/', data);
}

export async function registration(data: RegistrationData, doctor = false) {
    let url = '/api/patients/';
    if (doctor) {
        url = '/api/doctors/';
    }
    return axios.post(url, { ...data, doctor: data?.doctorId });
}

export async function getDoctors(): Promise<Doctor[]> {
    return axios.get('/api/doctors/').then((res) => res.data);
}

export async function login(data: LoginData): Promise<{ access: string, refresh: string}> {
    return axios.post('/api/auth/tokens/', data).then((res) => res.data);
}

export async function getRole(): Promise<{role: UserType}> {
    return axiosAuth.get('/api/users/me/role/').then((res) => res.data);
}

export async function refreshRefreshToken(refresh: string): Promise<{refresh: string}> {
    return axios.post('/api/auth/verify/', { refresh }).then((res) => res.data);
}

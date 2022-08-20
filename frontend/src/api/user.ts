import axios from 'axios';
import axiosAuth from 'components/axios.config';
import {
    RegistrationData, ResetPasswordData, Doctor, LoginData, UpdateUserData, User, UserType,
} from 'types';

export async function updateUser(data: UpdateUserData) {
    return axiosAuth.put<User>('/users/me', data).then((res) => res.data);
}

export async function changePassword({ oldPassword, password }:
     {oldPassword: string, password: string}) {
    return axiosAuth.post('/users/me/change-password', { oldPassword, password });
}

export async function getUserInfo() {
    return axiosAuth.get<User>('/users/me').then((res) => res.data);
}

export async function deleteAccount() {
    return axiosAuth.delete('/users/me');
}

export async function forgetPassword({ email } : { email: string }) {
    return axios.post('/api/auth/forget-password', { email });
}

export async function resetPassword(data: ResetPasswordData) {
    return axios.post('/api/auth/reset-password', data);
}

export async function registration(data: RegistrationData, doctor = false) {
    let url = '/api/patients';
    if (doctor) {
        url = '/api/doctors';
    }
    return axios.post(url, { ...data, doctor: data?.doctorId });
}

export async function getRole() {
    return axiosAuth.get<{role: UserType}>('/users/me/role').then((res) => res.data);
}

export async function getDoctors() {
    return axios.get<Doctor[]>('/api/doctors').then((res) => res.data);
}

export async function getTokens(data: LoginData) {
    return axios.post<{access: string, refresh: string}>('/api/auth/tokens', data).then((res) => res.data);
}

export async function refreshRefreshToken(refresh: string) {
    return axios.post<{refresh: string}>('/api/auth/verify', { refresh }).then((res) => res.data);
}

export async function getAccessToken(refresh: string | null) {
    return axios.post<{access: string}>('/api/auth/refresh', { refresh }).then((res) => res.data);
}

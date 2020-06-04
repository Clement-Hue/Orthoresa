import axios from 'axios';
import axiosAuth from '#components/Axios';

export async function updateUser({
    nom, prenom, email, numeroTel,
}) {
    return axiosAuth.put('/auth/user/update/', {
        nom, prenom, email, numero_tel: numeroTel,
    });
}


export async function changePassword({ oldPassword, newPassword }) {
    return axiosAuth.put('/auth/user/change_password/',
        { old_password: oldPassword, new_password: newPassword });
}

export async function getUserData() {
    return axiosAuth.get('./auth/user/');
}

export async function deleteCompte() {
    return axiosAuth.delete('/auth/user/supprime');
}

export async function initResetPassword({ email }) {
    return axios.post('/auth/initiate_reset_password/', { email });
}

export async function resetPassword(data) {
    return axios.post('/auth/reset_password/', data);
}

export async function inscription(data, ortho = false) {
    let url = '/auth/registration/';
    if (ortho) {
        url = '/auth/registration/ortho/';
    }
    return axios.post(url, data);
}

export async function getListOrtho() {
    return axios.get('/auth/liste_ortho/');
}

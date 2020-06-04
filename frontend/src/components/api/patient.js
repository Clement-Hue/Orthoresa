import axiosAuth from '#components/Axios';

export async function updatePatient(id, data) {
    return axiosAuth.put(`/ortho/patient/${id}/update/`, data);
}

export async function deletePatient(id) {
    return axiosAuth.delete(`/ortho/patient/${id}/supprime/`);
}

export async function activePatient(id) {
    return axiosAuth.put(`/ortho/patient/${id}/activation/`);
}

export async function getPatients() {
    return axiosAuth.get('/ortho/patient/');
}

export async function createPatient(data) {
    return axiosAuth.post('/ortho/patient/create/', data);
}

export async function getPatientsActive() {
    return axiosAuth.get('/ortho/patient/active/');
}

import axiosAuth from '#components/Axios';

export async function updatePatient(id: number, data) {
    return axiosAuth.put(`/ortho/patient/${id}/update/`, data);
}

export async function deletePatient(id: number) {
    return axiosAuth.delete(`/ortho/patient/${id}/supprime/`);
}

export async function activePatient(id: number) {
    return axiosAuth.put(`/ortho/patient/${id}/activation/`);
}

export async function getPatients() {
    return axiosAuth.get('/ortho/patient/');
}

export async function createPatient(data: number) {
    return axiosAuth.post('/ortho/patient/create/', data);
}

export async function getPatientsActive() {
    return axiosAuth.get('/ortho/patient/active/');
}

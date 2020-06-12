import axiosAuth from '#components/Axios';
import { ValidatedPatientData, PatientActive } from '#interfaces';

export async function updatePatient(id: number, data: ValidatedPatientData) {
    return axiosAuth.put(`/ortho/patient/${id}/update/`, { ...data, rdv_duration: data.rdvDuration });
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

export async function getPatientsActive(): Promise<PatientActive[]> {
    return axiosAuth.get('/ortho/patient/active/').then((res) => res.data);
}

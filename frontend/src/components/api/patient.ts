import axiosAuth from '#components/Axios';
import {
    ValidatedPatientData, PatientActive, PatientData, UserData,
} from '#types';

export async function updatePatient(id: number, data: ValidatedPatientData) {
    return axiosAuth.put(`/ortho/patient/${id}/update/`, data);
}

export async function deletePatient(id: number) {
    return axiosAuth.delete(`/ortho/patient/${id}/supprime/`);
}

export async function activePatient(id: number) {
    return axiosAuth.post(`/ortho/patients/${id}/activation/`);
}

export async function getPatients(): Promise<PatientData[]> {
    return axiosAuth.get('/ortho/patients/').then((res) => res.data);
}

export async function createPatient(data: UserData): Promise<PatientData> {
    return axiosAuth.post('/ortho/patient/create/', data).then((res) => res.data);
}

export async function getPatientsActive(): Promise<PatientActive[]> {
    return axiosAuth.get('/ortho/patients/active/').then((res) => res.data);
}

import axiosAuth from '#components/Axios';
import {
    ValidatedPatientData, PatientData, UserData,
} from '#types';

export async function updatePatient(id: number, data: ValidatedPatientData, partial = false) {
    const method = partial ? 'patch' : 'put';
    return axiosAuth[method](`/ortho/patient/${id}/update/`, data);
}

export async function deletePatient(id: number) {
    return axiosAuth.delete(`/ortho/patients/${id}/`);
}

export async function activePatient(id: number) {
    return axiosAuth.post(`/ortho/patients/${id}/activation/`);
}

export async function getPatients(): Promise<PatientData[]> {
    return axiosAuth.get('/ortho/patients/').then((res) => res.data);
}

export async function createPatient(data: UserData): Promise<PatientData> {
    return axiosAuth.post('/ortho/patients/', data).then((res) => res.data);
}

export async function getPatientsActive(): Promise<PatientData[]> {
    return axiosAuth.get('/ortho/patients/active/').then((res) => res.data);
}

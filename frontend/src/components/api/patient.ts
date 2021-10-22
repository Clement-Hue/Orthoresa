import axiosAuth from '#components/Axios';
import {
    ValidatedDetailsPatientData, PatientData, UserData,
} from '#types';

export async function updatePatient(id: number, data: ValidatedDetailsPatientData,
    options = { partial: false }) {
    const method = options.partial ? 'patch' : 'put';
    return axiosAuth[method](`/api/patients/${id}/`, { details: data });
}

export async function deletePatient(id: number) {
    return axiosAuth.delete(`/api/patients/${id}/`);
}

export async function activePatient(id: number) {
    return axiosAuth.post(`/api/patients/${id}/activation/`);
}

export async function getPatients(): Promise<PatientData[]> {
    return axiosAuth.get('/api/patients/').then((res) => res.data);
}

export async function createPatient(data: UserData): Promise<PatientData> {
    return axiosAuth.post('/api/patients/', data).then((res) => res.data);
}

export async function getPatientsActive(): Promise<PatientData[]> {
    return axiosAuth.get('/api/patients/active/').then((res) => res.data);
}

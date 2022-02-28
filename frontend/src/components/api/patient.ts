import axiosAuth from '#components/Axios';
import {
    ValidatedDetailsPatientData, Patient, RegistrationData, CreatePatientData,
} from '#types';

export async function updatePatient(id: number, data: ValidatedDetailsPatientData,
    options = { partial: false }) {
    const method = options.partial ? 'patch' : 'put';
    return axiosAuth[method](`/api/patients/${id}/`, data);
}

export async function deletePatient(id: number) {
    return axiosAuth.delete(`/api/patients/${id}/`);
}

export async function activePatient(id: number) {
    return axiosAuth.post(`/api/patients/${id}/activate/`);
}

export async function getPatients(): Promise<Patient[]> {
    return axiosAuth.get('/api/patients/').then((res) => res.data);
}

export async function createPatient(data: CreatePatientData): Promise<Patient> {
    return axiosAuth.post('/api/patients/create', data).then((res) => res.data);
}

export async function getActivatePatient(): Promise<Patient[]> {
    return axiosAuth.get('/api/patients?is_active=true/').then((res) => res.data);
}

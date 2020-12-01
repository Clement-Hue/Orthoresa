import axiosAuth from '#components/Axios';
import {
    ValidatedPatientData, PatientActive, PatientData, UserData,
} from '#types';

export async function updatePatient(id: number, data: ValidatedPatientData) {
    return axiosAuth.put(`/ortho/patient/${id}/update/`, { ...data, rdv_duration: data.rdvDuration });
}

export async function deletePatient(id: number) {
    return axiosAuth.delete(`/ortho/patient/${id}/supprime/`);
}

export async function activePatient(id: number) {
    return axiosAuth.put(`/ortho/patient/${id}/activation/`);
}

export async function getPatients(): Promise<PatientData[]> {
    return axiosAuth.get('/ortho/patient/').then((res) => (
        res.data.map((patient: any) => (
            {
                id: patient.id,
                pseudo: patient.pseudo,
                isActive: patient.is_active,
                rdvDuration: patient.rdv_duration,
                email: patient.email,
                numeroTel: patient.numeroTel,
            }
        ))
    ));
}

export async function createPatient(data: UserData): Promise<PatientData> {
    return axiosAuth.post('/ortho/patient/create/', { ...data, numero_tel: data.numeroTel })
        .then((res) => (
            { ...res.data, isActive: res.data.is_active, rdvDuration: res.data.rdv_duration }));
}

export async function getPatientsActive(): Promise<PatientActive[]> {
    return axiosAuth.get('/ortho/patient/active/').then((res) => res.data);
}

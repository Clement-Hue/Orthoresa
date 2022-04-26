import axiosAuth from 'components/axios.config';
import {
    UpdatePatientData, Patient, CreatePatientData, Sort,
} from 'types';
import { makeSortQuery } from 'utils';

export async function updatePatient(
    id: number,
    data: UpdatePatientData,
    options = { partial: false },
) {
    const method = options.partial ? 'patch' : 'put';
    return axiosAuth[method](`/patients/${id}/`, data);
}

/* TODO implémenté la fonction archiver en backend */
export async function archivedPatient(id: number) {
    // return axiosAuth.delete(`/api/patients/${id}/`);
    return Promise.resolve();
}

export async function refusedPatient(id: number) {
    return Promise.resolve();
}

export async function activePatient(id: number) {
    return axiosAuth.post(`/patients/${id}/activate/`);
}

export async function getPatients({ isActive, sort = [] }: {isActive?: boolean,
    sort?: Sort<'firstname' | 'lastname' | 'email'>[]} = {}): Promise<Patient[]> {
    return axiosAuth.get('/patients', {
        params: {
            is_active: isActive,
            sort_by: makeSortQuery(sort),
        },
    }).then((res) => res.data);
}

export async function getPatient(id: number): Promise<Patient> {
    return axiosAuth.get(`/patients/${id}`).then((res) => res.data);
}

export async function createPatient(data: CreatePatientData): Promise<Patient> {
    return axiosAuth.post('/patients/create', data).then((res) => res.data);
}

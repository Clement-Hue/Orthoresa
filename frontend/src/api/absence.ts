import moment from 'moment';
import { ValidatedAbsData } from 'types';
import axiosAuth from 'components/Axios';

export async function getAbsences(start: Date, end: Date): Promise<ValidatedAbsData[]> {
    return axiosAuth.get(
        '/api/absences/',
        { params: { start: moment(start).format('YYYY-MM-DD HH:mm'), end: moment(end).format('YYYY-MM-DD HH:mm') } },
    )
        .then((res) => res.data);
}

export async function updateAbs(id: number, data: ValidatedAbsData): Promise<ValidatedAbsData> {
    return axiosAuth.put(`/api/absences/${id}/`, data).then((res) => res.data);
}

export async function renewAbs(id: number, nbRenew: number): Promise<ValidatedAbsData[]> {
    return axiosAuth.post(`/api/absences/${id}/renew/`, { times: nbRenew }).then((res) => res.data);
}

export async function deleteAbs(id: number) {
    return axiosAuth.delete(`/api/absences/${id}/`);
}

export async function createAbs(data: ValidatedAbsData): Promise<ValidatedAbsData> {
    return axiosAuth.post('/api/absences/', data).then((res) => res.data);
}

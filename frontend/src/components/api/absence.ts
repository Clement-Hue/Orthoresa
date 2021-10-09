import moment from 'moment';
import { ValidatedAbsData } from '#types';
import axiosAuth from '#components/Axios';

export async function getAbsences(start: Date, end: Date): Promise<ValidatedAbsData[]> {
    return axiosAuth.get('/absences/',
        { params: { debut: moment(start).format('YYYY-MM-DD'), fin: moment(end).format('YYYY-MM-DD') } })
        .then((res) => res.data);
}

export async function updateAbs(id: number, data: ValidatedAbsData): Promise<ValidatedAbsData> {
    return axiosAuth.put(`/absences/${id}/`, data).then((res) => res.data);
}

export async function renewAbs(id: number, nbRenew: number): Promise<ValidatedAbsData[]> {
    return axiosAuth.post(`/absences/${id}/renew/`, { nbRenew }).then((res) => res.data);
}

export async function deleteAbs(id: number) {
    return axiosAuth.delete(`/absences/${id}/`);
}

export async function createAbs(data: ValidatedAbsData): Promise<ValidatedAbsData> {
    return axiosAuth.post('/absences/', data).then((res) => res.data);
}

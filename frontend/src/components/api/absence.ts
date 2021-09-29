import moment from 'moment';
import { ValidatedAbsData } from '#types';
import axiosAuth from '#components/Axios';

export async function getAbsences(start: Date, end: Date): Promise<ValidatedAbsData[]> {
    return axiosAuth.get('/ortho/absences/',
        { params: { debut: moment(start).format('YYYY-MM-DD'), fin: moment(end).format('YYYY-MM-DD') } })
        .then((res) => res.data);
}

export async function updateAbs(id: number, data: ValidatedAbsData): Promise<ValidatedAbsData> {
    return axiosAuth.put(`/ortho/absence/${id}/update/`, data).then((res) => res.data);
}

export async function renewAbs(id: number, nbRenew: number): Promise<ValidatedAbsData[]> {
    return axiosAuth.post(`/ortho/absence/${id}/renew/`, { nbRenew }).then((res) => res.data);
}

export async function deleteAbs(id: number) {
    return axiosAuth.delete(`/ortho/absence/${id}/supprime/`);
}

export async function createAbs(data: ValidatedAbsData): Promise<ValidatedAbsData> {
    return axiosAuth.post('/ortho/absence/create/', data).then((res) => res.data);
}

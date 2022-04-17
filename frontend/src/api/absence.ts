import moment from 'moment';
import { Absence, AddAbsData, UpdateAbsData } from 'types';
import axiosAuth from 'components/axios.config';

export async function getAbsences(start: Date, end: Date): Promise<Absence[]> {
    return axiosAuth.get(
        '/absences/',
        { params: { start: moment(start).format('YYYY-MM-DD HH:mm'), end: moment(end).format('YYYY-MM-DD HH:mm') } },
    )
        .then((res) => res.data);
}

export async function updateAbs(id: number, data: UpdateAbsData): Promise<Absence> {
    return axiosAuth.put(`/absences/${id}/`, data).then((res) => res.data);
}

export async function renewAbs(id: number, nbRenew: number): Promise<Absence[]> {
    return axiosAuth.post(`/absences/${id}/renew/`, { times: nbRenew }).then((res) => res.data);
}

export async function deleteAbs(id: number) {
    return axiosAuth.delete(`/absences/${id}/`);
}

export async function createAbs(data: AddAbsData): Promise<Absence> {
    return axiosAuth.post('/absences/', data).then((res) => res.data);
}

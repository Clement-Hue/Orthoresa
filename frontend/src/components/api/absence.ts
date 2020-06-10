import { ValidatedAbsData } from '#interfaces';
import axiosAuth from '#components/Axios';

export async function getAbsences(start: string, end: string): Promise<ValidatedAbsData[]> {
    return axiosAuth.get(`/ortho/absence/${start}/${end}/`).then((res) => res.data);
}

export async function updateAbs(id: number, data: ValidatedAbsData) {
    return axiosAuth.put(`/ortho/absence/${id}/update/`, data);
}

export async function renewAbs(id: number) {
    return axiosAuth.post(`/ortho/absence/${id}/renew/`);
}

export async function deleteAbs(id: number) {
    return axiosAuth.delete(`/ortho/absence/${id}/supprime/`);
}

export async function createAbs(data: ValidatedAbsData): Promise<ValidatedAbsData> {
    return axiosAuth.post('/ortho/absence/create/', data).then((res) => res.data);
}

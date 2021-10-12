import moment from 'moment';
import { ValidatedRdvData, RdvPatient } from '#types';
import axiosAuth from '#components/Axios';

export async function getRdvs(start: Date, end: Date): Promise<ValidatedRdvData[]> {
    return axiosAuth.get('/rendez-vous/',
        { params: { debut: moment(start).format('YYYY-MM-DD'), fin: moment(end).format('YYYY-MM-DD') } })
        .then((res) => res.data);
}

export async function updateRdv(id: number, data: ValidatedRdvData): Promise<ValidatedRdvData> {
    return axiosAuth.put(`/rendez-vous/${id}/`, data).then((res) => res.data);
}

/* le patient annule un rendez-vous */
export async function cancelRdv(id: number, raison: string) {
    return axiosAuth.delete(`/calendrier/rendez_vous/${id}/annulation/`, { data: { raison } });
}

/* liste des rendez-vous du patient */
export async function getRdvsPatient(): Promise<RdvPatient[]> {
    return axiosAuth.get('/api/rendez-vous/',{
        params: { debut: moment().format('YYY-MM-DD') },
    }).then((res) => res.data);
}

export async function renewRdv(id: number, nbRenew: number): Promise<ValidatedRdvData[]> {
    return axiosAuth.post(`/rendez-vous/${id}/renew/`, { nbRenew }).then((res) => res.data);
}

/* l'orhto supprime un rendez-vous */
export async function deleteRdv(id: number, raison: string) {
    return axiosAuth.delete(`/rendez-vous/${id}/`, { data: { raison } });
}

export async function createRdv(data: ValidatedRdvData):Promise<ValidatedRdvData> {
    return axiosAuth.post('/rendez-vous/', data).then((res) => res.data);
}

export async function prendreRdv(data: { debut: Date }): Promise<RdvPatient> {
    return axiosAuth.post('/calendrier/rendez_vous/create/', data).then((res) => res.data);
}

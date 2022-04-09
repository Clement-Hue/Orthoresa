import moment from 'moment';
import {
    Reservation, RendezVous, AddRdvData, UpdateRdvData,
} from 'types';
import axiosAuth from 'components/Axios';

export async function getRdvs(start: Date, end: Date): Promise<RendezVous[]> {
    return axiosAuth.get(
        '/api/rendez-vous/',
        { params: { start: moment(start).format('YYYY-MM-DD HH:mm'), fin: moment(end).format('YYYY-MM-DD HH:mm') } },
    )
        .then((res) => res.data);
}

export async function updateRdv(id: number, data: UpdateRdvData): Promise<RendezVous> {
    return axiosAuth.put(`/api/rendez-vous/${id}/`, data).then((res) => res.data);
}

/* le patient annule un rendez-vous */
export async function cancelReservation(id: number, reason: string) {
    return axiosAuth.delete(`/api/reservations/${id}/`, { data: { reason } });
}

/* liste des rendez-vous du patient */
export async function getReservations(): Promise<Reservation[]> {
    return axiosAuth.get('/api/reservations/', {
        params: { start: moment().format('YYYY-MM-DD HH:mm') },
    }).then((res) => res.data);
}

export async function renewRdv(id: number, nbRenew: number): Promise<RendezVous[]> {
    return axiosAuth.post(`/api/rendez-vous/${id}/renew/`, { times: nbRenew }).then((res) => res.data);
}

/* l'orhto supprime un rendez-vous */
export async function deleteRdv(id: number, reason: string = '') {
    return axiosAuth.delete(`/api/rendez-vous/${id}/`, { data: { reason } });
}

export async function createRdv(data: AddRdvData):Promise<RendezVous> {
    return axiosAuth.post('/api/rendez-vous/', data).then((res) => res.data);
}

export async function makeReservation(data: { start: Date }): Promise<Reservation> {
    return axiosAuth.post('/api/reservations/', data).then((res) => res.data);
}

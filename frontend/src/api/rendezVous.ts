import moment from 'moment';
import {
    Reservation, RendezVous, AddRdvData, UpdateRdvData,
} from 'types';
import axiosAuth from 'components/axios.config';

export async function getRdvs(
    startDate?: Date,
    endDate?: Date,
    { patient }: {patient?: number} = {},
): Promise<RendezVous[]> {
    let start;
    let end;
    if (startDate) start = moment(startDate).toISOString();
    if (endDate) end = moment(endDate).toISOString();
    return axiosAuth.get(
        '/rendez-vous/',
        { params: { start, end, patient } },
    ).then((res) => res.data);
}

export async function updateRdv(id: number, data: UpdateRdvData): Promise<RendezVous> {
    return axiosAuth.put(`/rendez-vous/${id}/`, data).then((res) => res.data);
}

/* le patient annule un rendez-vous */
export async function cancelReservation(id: number, reason: string) {
    return axiosAuth.delete(`/reservations/${id}/`, { data: { reason } });
}

/* liste des rendez-vous du patient */
export async function getReservations(): Promise<Reservation[]> {
    return axiosAuth.get('/reservations/', {
        params: { start: moment().format('YYYY-MM-DD HH:mm') },
    }).then((res) => res.data);
}

export async function renewRdv(id: number, nbRenew: number): Promise<RendezVous[]> {
    return axiosAuth.post(`/rendez-vous/${id}/renew/`, { times: nbRenew }).then((res) => res.data);
}

/* l'orhto supprime un rendez-vous */
export async function deleteRdv(id: number, reason: string = '') {
    return axiosAuth.delete(`/rendez-vous/${id}/`, { data: { reason } });
}

export async function createRdv(data: AddRdvData):Promise<RendezVous> {
    return axiosAuth.post('/rendez-vous/', data).then((res) => res.data);
}

export async function makeReservation(data: { start: Date }): Promise<Reservation> {
    return axiosAuth.post('/reservations/', data).then((res) => res.data);
}

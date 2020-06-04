import axiosAuth from '#components/Axios';

export async function getRdvs(start, end) {
    return axiosAuth.get(`/ortho/rendez_vous/${start}/${end}/`);
}

export async function updateRdv(id, data) {
    return axiosAuth.put(`/ortho/rendez_vous/${id}/update/`, data);
}

export async function cancelRdv(id, raison) {
    return axiosAuth.delete(`/calendrier/rendez_vous/${id}/annulation/`, { data: { raison } });
}

export async function getRdvsPatient() {
    return axiosAuth.get('/calendrier/rendez_vous/');
}

export async function renewRdv(id) {
    return axiosAuth.post(`/ortho/rendez_vous/${id}/renew/`);
}

export async function deleteRdv(id, raison) {
    return axiosAuth.delete(`/ortho/rendez_vous/${id}/supprime/`, { data: { raison } });
}

export async function createRdv(data) {
    return axiosAuth.post('/ortho/rendez_vous/create/', data);
}

export async function prendreRdv(data) {
    return axiosAuth.post('/calendrier/rendez_vous/create/', data);
}

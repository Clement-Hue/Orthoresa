import axiosAuth from '#components/Axios';

export async function getAbsences(start, end) {
    return axiosAuth.get(`/ortho/absence/${start}/${end}/`);
}

export async function updateAbs(id, data) {
    return axiosAuth.put(`/ortho/absence/${id}/update/`, data);
}

export async function renewAbs(id) {
    return axiosAuth.post(`/ortho/absence/${id}/renew/`);
}

export async function deleteAbs(id) {
    return axiosAuth.delete(`/ortho/absence/${id}/supprime/`);
}

export async function createAbs(data) {
    return axiosAuth.post('/ortho/absence/create/', data);
}

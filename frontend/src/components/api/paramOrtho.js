import axiosAuth from '#components/Axios';

export async function getParam() {
    return axiosAuth.get('/ortho/parametre/');
}

export async function updateParam(data) {
    return axiosAuth.put('/ortho/parametre/update/', data);
}

export async function getOpenDays() {
    return axiosAuth.get('/calendrier/jour_ouvert/');
}

export async function getListHoraire(annee, mois, jour) {
    return axiosAuth.get(`/calendrier/heureDisponible/${annee}/${mois}/${jour}/`);
}

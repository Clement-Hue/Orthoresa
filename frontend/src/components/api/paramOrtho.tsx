import axiosAuth from '#components/Axios';
import { ValidatedParamData } from '#interfaces';

export async function getParam() {
    return axiosAuth.get('/ortho/parametre/');
}

export async function updateParam(data: ValidatedParamData) {
    return axiosAuth.put('/ortho/parametre/update/', { ...data, nb_semaineOuverte_rdv: data.nbOpenWeek });
}

export async function getOpenDays() {
    return axiosAuth.get('/calendrier/jour_ouvert/');
}

export async function getListHoraire(annee: string, mois: string, jour: string) {
    return axiosAuth.get(`/calendrier/heureDisponible/${annee}/${mois}/${jour}/`);
}

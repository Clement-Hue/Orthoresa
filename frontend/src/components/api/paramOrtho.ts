import axiosAuth from '#components/Axios';
import { ParamOrthoData, Jour } from '#interfaces';

export async function getParamOrtho(): Promise<ParamOrthoData> {
    return axiosAuth.get('/ortho/parametre/').then((response) => {
        const { data } = response;
        const jours: Jour[] = [];
        Object.entries(data).forEach(([key, value] : [string, any]) => {
            if (key === 'nb_semaineOuverte_rdv') return;
            jours.push({
                id: value.id,
                name: key,
                jourOnOff: value.jourOnOff,
                debutJour: value.debut_jour,
                finJour: value.fin_jour,
                debutPauseMidi: value.debutPause_midi,
                finPauseMidi: value.finPause_midi,
            });
        });
        return { nbOpenWeek: data.nb_semaineOuverte_rdv, jours };
    });
}

export async function updateParamOrtho(data: ParamOrthoData) {
    const res: any = {};
    const { nbOpenWeek, jours } = data;
    res.nb_semaineOuverte_rdv = nbOpenWeek;
    jours.forEach((jour) => {
        res[jour.name] = {
            jourOnOff: jour.jourOnOff,
            debut_jour: jour.debutJour,
            fin_jour: jour.finJour,
            debutPause_midi: jour.debutPauseMidi,
            finPause_midi: jour.finPauseMidi,
        };
    });
    return axiosAuth.put('/ortho/parametre/update/', res);
}

export async function getOpenDays(): Promise<{ [key:string]:any, nbOpenWeek: number,
    lundi: Jour, mardi: Jour, mercredi: Jour, jeudi: Jour, vendredi: Jour, samedi: Jour,
}> {
    return axiosAuth.get('/calendrier/jour_ouvert/').then((res) => ({
        ...res.data, nbOpenWeek: res.data.nb_semaineOuverte_rdv,
    }));
}

export async function getListHoraire(annee: number, mois: number, jour: number): Promise<string[]> {
    return axiosAuth.get(`/calendrier/heureDisponible/${annee}/${mois}/${jour}/`).then((res) => res.data);
}

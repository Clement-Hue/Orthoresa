import moment from 'moment';
import axiosAuth from '#components/Axios';
import { ParamOrthoData, Jour } from '#types';

export async function getParamOrtho(): Promise<ParamOrthoData> {
    return axiosAuth.get('/api/parametres/me/').then((response) => {
        const { data } = response;
        const jours: Jour[] = [];
        Object.entries(data).forEach(([key, value] : [string, any]) => {
            if (key === 'nbSemaineOuverteRdv') return;
            jours.push({
                name: key, ...value,
            });
        });
        return { nbOpenWeek: data.nbSemaineOuverteRdv, jours };
    });
}

export async function updateParamOrtho(data: ParamOrthoData) {
    const res: any = {};
    const { nbOpenWeek, jours } = data;
    res.nbSemaineOuverteRdv = nbOpenWeek;
    jours.forEach((jour) => {
        res[jour.name] = {
            jourOnOff: jour.jourOnOff,
            debutJour: jour.debutJour,
            finJour: jour.finJour,
            debutPauseMidi: jour.debutPauseMidi,
            finPauseMidi: jour.finPauseMidi,
        };
    });
    return axiosAuth.put('/api/parametres/me/', res);
}

export async function getOpenDays(): Promise<{ [key:string]:any, nbOpenWeek: number,
    lundi: Jour, mardi: Jour, mercredi: Jour, jeudi: Jour, vendredi: Jour, samedi: Jour,
}> {
    return axiosAuth.get('/api/reservations/days_available/').then((res) => ({
        ...res.data, nbOpenWeek: res.data.nbSemaineOuverteRdv,
    }));
}

export async function getListHoraire(annee: number, mois: number, jour: number): Promise<string[]> {
    return axiosAuth.get(`/api/reservations/hours_available/${annee}/${mois}/${jour}/`)
        .then((res) => res.data.hours.map((h: string) => moment.utc(`${annee}-${mois}-${jour} ${h}`, 'YYYY-MM-DD HH:mm:ss').local().format('HH:mm:ss')));
}

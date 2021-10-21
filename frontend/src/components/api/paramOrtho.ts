import moment from 'moment';
import axiosAuth from '#components/Axios';
import { ParamOrthoData, Jour } from '#types';

export async function getParamOrtho(): Promise<ParamOrthoData> {
    return axiosAuth.get('/parametres/me/').then((response) => {
        const { data } = response;
        const jours: Jour[] = [];
        Object.entries(data).forEach(([key, value] : [string, any]) => {
            if (key === 'nbSemaineOuverteRdv') return;
            jours.push({
                name: key,
                debutJour: moment.utc(value.debutJour, 'HH:mm:ss').local().format('HH:mm:ss'),
                finJour: moment.utc(value.finJour, 'HH:mm:ss').local().format('HH:mm:ss'),
                debutPauseMidi: moment.utc(value.debutPauseMidi, 'HH:mm:ss').local().format('HH:mm:ss'),
                finPauseMidi: moment.utc(value.finPauseMidi, 'HH:mm:ss').local().format('HH:mm:ss'),
                jourOnOff: value.jourOnOff,
                id: value.id,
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
            debutJour: moment(jour.debutJour, 'HH:mm:ss').utc().format('HH:mm:ss'),
            finJour: moment(jour.finJour, 'HH:mm:ss').utc().format('HH:mm:ss'),
            debutPauseMidi: moment(jour.debutPauseMidi, 'HH:mm:ss').utc().format('HH:mm:ss'),
            finPauseMidi: moment(jour.finPauseMidi, 'HH:mm:ss').utc().format('HH:mm:ss'),
        };
    });
    return axiosAuth.put('/parametres/me/', res);
}

export async function getOpenDays(): Promise<{ [key:string]:any, nbOpenWeek: number,
    lundi: Jour, mardi: Jour, mercredi: Jour, jeudi: Jour, vendredi: Jour, samedi: Jour,
}> {
    return axiosAuth.get('/reservations/days_available/').then((res) => ({
        ...res.data, nbOpenWeek: res.data.nbSemaineOuverteRdv,
    }));
}

export async function getListHoraire(annee: number, mois: number, jour: number): Promise<string[]> {
    return axiosAuth.get(`/calendrier/heureDisponible/${annee}/${mois}/${jour}/`)
        .then((res) => res.data.map((h: string) => moment.utc(h, 'HH:mm:ss').local().format('HH:mm:ss')));
}

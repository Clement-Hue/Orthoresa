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
            debutJour: moment(jour.debutJour, 'HH:mm:ss').format('HH:mm:ssZZ'),
            finJour: moment(jour.finJour, 'HH:mm:ss').format('HH:mm:ssZZ'),
            debutPauseMidi: moment(jour.debutPauseMidi, 'HH:mm:ss').format('HH:mm:ssZZ'),
            finPauseMidi: moment(jour.finPauseMidi, 'HH:mm:ss').format('HH:mm:ssZZ'),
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

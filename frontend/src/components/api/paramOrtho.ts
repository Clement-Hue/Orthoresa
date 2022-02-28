import moment from 'moment';
import axiosAuth from '#components/Axios';
import { DoctorSetting, Day } from '#types';

export async function getDoctorSetting(): Promise<DoctorSetting> {
    return axiosAuth.get('/api/settings/').then((response) => {
        const { data } = response;
        const jours: Day[] = [];
        Object.entries(data).forEach(([key, value] : [string, any]) => {
            if (key === 'days') {
                value.forEach((day: string, dayValue: any) => {
                    jours.push({
                        name: day, ...dayValue,
                    });
                });
            }
        });
        return { nbOpenWeek: data.nbOpenWeek, jours };
    });
}

export async function updateDoctorSetting(data: DoctorSetting) {
    const res: any = {};
    const { nbOpenWeek, jours } = data;
    res.nbOpenWeek = nbOpenWeek;
    res.days = {};
    jours.forEach((day) => {
        res.days[day.name] = day;
    });
    return axiosAuth.put('/api/settings/', res);
}

export async function getOpenDays(): Promise<{ [key:string]:any, nbOpenWeek: number,
    lundi: Day, mardi: Day, mercredi: Day, jeudi: Day, vendredi: Day, samedi: Day,
}> {
    return axiosAuth.get('/api/reservations/days_available/').then((res) => ({
        ...res.data, nbOpenWeek: res.data.nbSemaineOuverteRdv,
    }));
}

export async function getListHoraire(annee: number, mois: number, jour: number): Promise<string[]> {
    return axiosAuth.get(`/api/reservations/hours_available/${annee}/${mois}/${jour}/`)
        .then((res) => res.data.hours.map((h: string) => moment.utc(`${annee}-${mois}-${jour} ${h}`, 'YYYY-M-D HH:mm:ss').local().format('HH:mm:ss')));
}

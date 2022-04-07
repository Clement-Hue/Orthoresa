import axiosAuth from 'components/Axios';
import { DoctorSetting, Day } from 'types';

export async function getDoctorSetting(): Promise<DoctorSetting> {
    return axiosAuth.get('/api/settings/').then((response) => {
        const { data } = response;
        const days: Day[] = [];
        Object.entries(data.days).forEach(([key, value] : [string, any]) => {
            days.push({
                name: key, ...value,
            });
        });
        return { nbOpenWeek: data.nbOpenWeek, days };
    });
}

export async function updateDoctorSetting(data: DoctorSetting) {
    const res: any = {};
    const { nbOpenWeek, days } = data;
    res.nbOpenWeek = nbOpenWeek;
    res.days = {};
    days.forEach((day) => {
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

export async function getSchedules(): Promise<string[]> {
    return axiosAuth.get('/api/reservations/schedules/').then((res) => res.data);
}

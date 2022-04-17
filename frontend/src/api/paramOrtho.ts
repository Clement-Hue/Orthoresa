import axiosAuth from 'components/axios.config';
import { DoctorSetting, Day } from 'types';

export async function getDoctorSetting(): Promise<DoctorSetting> {
    return axiosAuth.get('/settings/').then((response) => {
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
    return axiosAuth.put('/settings/', res);
}

export async function getSchedules(): Promise<string[]> {
    return axiosAuth.get('/reservations/schedules/').then((res) => res.data);
}

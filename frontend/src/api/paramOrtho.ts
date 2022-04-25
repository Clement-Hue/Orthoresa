import axiosAuth from 'components/axios.config';
import { DoctorSetting, Day } from 'types';

function formatDoctorSetting(data: any): DoctorSetting {
    const days: Day[] = [];
    Object.entries(data.days).forEach(([key, value]: [string, any]) => {
        days.push({
            name: key, ...value,
        });
    });
    return { nbOpenWeek: data.nbOpenWeek, days };
}

export async function getDoctorSetting(): Promise<DoctorSetting> {
    return axiosAuth.get('/settings/').then((response) => {
        const { data } = response;
        return formatDoctorSetting(data);
    });
}

export async function updateDoctorSetting(data: DoctorSetting) {
    const body: any = {};
    const { nbOpenWeek, days } = data;
    body.nbOpenWeek = nbOpenWeek;
    body.days = {};
    days.forEach((day) => {
        body.days[day.name] = day;
    });
    return axiosAuth.put('/settings/', body).then((res) => (
        formatDoctorSetting(res.data)));
}

export async function getSchedules(): Promise<string[]> {
    return axiosAuth.get('/reservations/schedules/').then((res) => res.data);
}

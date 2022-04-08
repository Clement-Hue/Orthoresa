export interface DoctorSetting {
    days: Day[],
    nbOpenWeek: number,
}

export interface Day {
    id: number,
    name: string,
    activate: boolean,
    start: string,
    end: string,
    startBreak: string,
    endBreak: string,
}

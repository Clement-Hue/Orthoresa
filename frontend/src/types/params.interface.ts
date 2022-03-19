export interface DoctorSetting {
    jours: Day[],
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

export interface ErrorParams {
    [key:string] : any
    nbOpenWeek?: string,
}

export enum Horaire {
    DEBUT_JOUR = 'debutJour',
    DEBUT_PAUSE_MIDI = 'debutPauseMidi',
    FIN_PAUSE_MIDI = 'finPauseMidi',
    FIN_JOUR = 'finJour',
}

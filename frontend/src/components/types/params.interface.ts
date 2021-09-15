export interface ParamOrthoData {
    jours: Jour[],
    nbOpenWeek: number,
}

export interface Jour {
    id: number,
    name: string,
    jourOnOff: boolean,
    debutJour: string,
    finJour: string,
    debutPauseMidi: string,
    finPauseMidi: string,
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

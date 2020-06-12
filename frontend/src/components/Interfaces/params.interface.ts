export interface ValidatedParamData {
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
    [key:string] :string | undefined,
    debutJour?: string,
    finJour?: string,
    debutPauseMidi?: string,
    finPauseMidi?: string,
    nbOpenWeek?: string,
}

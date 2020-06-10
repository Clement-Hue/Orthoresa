export interface Socket {
    event: Event,
}
export interface SocketRdvEvent extends Socket{
    id: number,
    debut: Date,
    fin: Date,
    commentaire: string,
    confirme: boolean,
    patient: string,
    raison: string,
}

export enum Event {
    RDV_CANCELED = 'RDV_CANCELED',
    RDV_CREATED = 'RDV_CREATED',
}

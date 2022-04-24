export * from './abs.interface';
export * from './rdv.interface';
export * from './user.interface';
export * from 'types/doctor-setting.interface';
export * from './patient.interface';
export * from './event.interface';
export { default as SocketEvent } from './socket-event';

export interface Sort<T extends string> {
    by: T
    order?: 'asc' | 'desc'
}
export type ChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
export type UserType = 'Patient' | 'Doctor';

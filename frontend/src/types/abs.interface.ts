import { Event } from './event.interface';

export interface Absence extends Event {
    reason?: string
}

export interface AddAbsData {
    start: Date
    end: Date
    reason?: string
}

export interface UpdateAbsData {
    start: Date
    end: Date
    reason?: string
}

import { AxiosPromise } from 'axios';
import { AbsData } from '#helper';

declare module '#api' {
    export function createAbs(data: AbsData): AxiosPromise;
    export function getAbsences(start: Date, end: Date) : AxiosPromise;
    export function updateAbs(id: number, data: AbsData) : AxiosPromise;
    export function renewAbs(id: number) : AxiosPromise;
    export function deleteAbs(id: number) : AxiosPromise;
}

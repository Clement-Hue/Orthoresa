import ReconnectingWebSocket from 'reconnecting-websocket';
import { SocketRdvData, SocketPatientData } from '#types';

export interface AlerteState {
    newPatient: number,
    newRdv: number,
    socket?: ReconnectingWebSocket,
    socketMessage?: SocketRdvData | SocketPatientData,
}

import { SocketRdvData, SocketPatientData } from '#types';
import WebSocket from '#utils/websocket';

export interface AlerteState {
    newPatient: number,
    newRdv: number,
    socket?: WebSocket,
    socketMessage?: SocketRdvData | SocketPatientData,
}

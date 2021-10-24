import ReconnectingWebSocket from 'reconnecting-websocket';
import { AppActions, AlerteAction } from '../types/actions';
import { SocketRdvData, SocketPatientData } from '#types';

/**
 * Emet les messages du socket
 */
export const socketMessage = (
    socket: ReconnectingWebSocket, message?: SocketRdvData | SocketPatientData,
): AppActions => ({
    type: AlerteAction.SOCKET_MESSAGE,
    message,
    socket,
});

/**
 * Action d'alert d'un nouveau patient non active, indique le nombre de patient
 * non activé
 * @param {int} nbNotActivatedPatient: nombre de patient non activé de l'orthophoniste
 * connecté
 */
export const nbNewPatient = (nbNotActivatedPatient: number): AppActions => ({
    type: AlerteAction.NB_NEW_PATIENT,
    newPatient: nbNotActivatedPatient,
});

/**
 * Alerte en cas de rendez-vous non confirmé: indique le nombre de rendez-vous non confirmé
 * @param {int} nbNotConfirmRdv: nombre de rendez-vous non confirmé de l'orthphoniste
 * connecté
 */
export const nbNewRdv = (nbNotConfirmRdv: number): AppActions => ({
    type: AlerteAction.NB_NEW_RDV,
    newRdv: nbNotConfirmRdv,
});

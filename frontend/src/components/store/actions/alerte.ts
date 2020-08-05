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


/**
 * Diminue de 1 le nombre de non active patient, car un patient a été activé ou refusé.
 * Celà évite de refaire un fetch au serveur
 */
export const newPatientMinusOne = (): AppActions => ({
    type: AlerteAction.DECREMENT_NEW_PATIENT,
});

/**
 * Augmente de 1 le nombre de non active patient, car un nouveau patient vient de s'inscrire
 */
export const newPatientPlusOne = (): AppActions => ({
    type: AlerteAction.INCREMENT_NEW_PATIENT,
});

/**
 * Diminue de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdvMinusOne = (): AppActions => ({
    type: AlerteAction.DECREMENT_NEW_RDV,
});


/**
 * Augmente de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdvPlusOne = (nbRdv = 1): AppActions => ({
    type: AlerteAction.INCREMENT_NEW_RDV,
    nbRdv,
});

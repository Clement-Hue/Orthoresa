import ReconnectingWebSocket from 'reconnecting-websocket';
import { SocketRdvData, SocketPatientData } from '#types';

export enum AuthAction {
    AUTH_START = 'AUTH_START',
    AUTH_SUCCESS = 'AUTH_SUCCESS',
    AUTH_FAIL = 'AUTH_FAIL',
    AUTH_LOGOUT = 'AUTH_LOGOUT',
}

export enum AlerteAction {
    SOCKET_MESSAGE = 'SOCKET_MESSAGE',
    NB_NEW_PATIENT = 'NB_NEW_PATIENT',
    NB_NEW_RDV = 'NB_NEW_RDV',
    INCREMENT_NEW_RDV = 'INCREMENT_NEW_RDV',
    DECREMENT_NEW_RDV = 'DECREMENT_NEW_RDV',
    INCREMENT_NEW_PATIENT= 'INCREMENT_NEW_PATIENT',
    DECREMENT_NEW_PATIENT= 'DECREMENT_NEW_PATIENT',
}


/* auth */
export interface AuthStartAction {
    type: typeof AuthAction.AUTH_START,
    isRefreshing: boolean,
}

export interface AuthSuccessAction {
    type: typeof AuthAction.AUTH_SUCCESS,
    isOrtho: boolean,
}

export interface AuthFailAction {
    type: typeof AuthAction.AUTH_FAIL,
    error: {[key:string]: string | undefined }
}

export interface AuthLogoutAction {
    type: typeof AuthAction.AUTH_LOGOUT,
}

/* alerte */
export interface NbNewPatientAction {
    type: typeof AlerteAction.NB_NEW_PATIENT,
    newPatient: number,
}

export interface NbNewRdvAction {
    type: typeof AlerteAction.NB_NEW_RDV,
    newRdv: number,
}


export interface newPatientMinusOne {
    type: typeof AlerteAction.DECREMENT_NEW_PATIENT,
}


export interface newPatientPlusOne{
    type: typeof AlerteAction.INCREMENT_NEW_PATIENT,
}


export interface newRdvMinusOne{
    type: typeof AlerteAction.DECREMENT_NEW_RDV,
}


export interface newRdvPlusOne{
    type: typeof AlerteAction.INCREMENT_NEW_RDV,
    nbRdv: number,
}

export interface SocketMessageAction {
    type: typeof AlerteAction.SOCKET_MESSAGE,
    message?: SocketRdvData | SocketPatientData,
    socket:ReconnectingWebSocket,
}

export type AuthActionType = AuthStartAction | AuthLogoutAction | AuthFailAction | AuthSuccessAction
export type AlerteActionType = NbNewPatientAction | NbNewRdvAction | SocketMessageAction
| newPatientMinusOne | newPatientPlusOne | newRdvMinusOne | newRdvPlusOne

export type AppActions = AuthActionType | AlerteActionType

import {
    Patient, RendezVous, CancelledRdvData, UserType,
} from 'types';

export enum AuthAction {
    AUTH_START = 'AUTH_START',
    AUTH_SUCCESS = 'AUTH_SUCCESS',
    AUTH_FAIL = 'AUTH_FAIL',
    AUTH_LOGOUT = 'AUTH_LOGOUT',
}

export enum RealTimeAction {
    NEW_RDV = 'NEW_RDV',
    NEW_PATIENT = 'NEW_PATIENT',
    CANCELLED_RDV = 'CANCELLED_RDV'
}

/* auth */
export interface AuthStartAction {
    type: AuthAction.AUTH_START
    payload: { isRefreshing: boolean }
}

export interface AuthSuccessAction {
    type: AuthAction.AUTH_SUCCESS
    payload: { role: UserType }
}

export interface AuthFailAction {
    type: AuthAction.AUTH_FAIL
}

export interface AuthLogoutAction {
    type: AuthAction.AUTH_LOGOUT
}

export type AuthActionType = AuthStartAction | AuthLogoutAction | AuthFailAction | AuthSuccessAction

export interface NewRdvAction {
    type: RealTimeAction.NEW_RDV
    payload: RendezVous
}

export interface CancelledRdvAction {
    type: RealTimeAction.CANCELLED_RDV
    payload: CancelledRdvData
}

export interface NewPatientAction {
    type: RealTimeAction.NEW_PATIENT
    payload: Patient
}

export type RealTimeActionType = NewRdvAction | CancelledRdvAction | NewPatientAction

export type AppActions = AuthActionType | RealTimeActionType

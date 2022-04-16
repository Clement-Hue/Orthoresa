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

export enum CounterAction {
    SET_NEW_PATIENT_LIST = 'SET_NEW_PATIENT_LIST',
    SET_NEW_RDV_LIST = 'SET_NEW_RDV_LIST',
    ACTIVATE_PATIENT = 'ACTIVATE_PATIENT',
    UPDATE_RDV = 'UPDATE_RDV',
    DELETE_RDV = 'DELETE_RDV'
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

export interface SetNewPatientListAction {
    type: CounterAction.SET_NEW_PATIENT_LIST,
    payload: Patient[]
}

export interface SetNewRdvListAction {
    type: CounterAction.SET_NEW_RDV_LIST,
    payload: RendezVous[]
}

export interface ActivatePatientAction {
    type: CounterAction.ACTIVATE_PATIENT
    payload: Patient
}

export interface UpdateRdvAction {
    type: CounterAction.UPDATE_RDV,
    payload: RendezVous
}

export interface DeleteRdvAction {
    type: CounterAction.DELETE_RDV,
    payload: RendezVous
}

export type CounterActionType = SetNewRdvListAction | SetNewPatientListAction
    | ActivatePatientAction | UpdateRdvAction | DeleteRdvAction

export type AppActions = AuthActionType | RealTimeActionType | CounterActionType

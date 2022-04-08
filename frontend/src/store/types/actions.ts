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
}

/* auth */
export interface AuthStartAction {
    type: typeof AuthAction.AUTH_START,
    isRefreshing: boolean,
}

export interface AuthSuccessAction {
    type: typeof AuthAction.AUTH_SUCCESS,
    isDoctor: boolean,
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

export type AuthActionType = AuthStartAction | AuthLogoutAction | AuthFailAction | AuthSuccessAction
export type AlerteActionType = NbNewPatientAction | NbNewRdvAction

export type AppActions = AuthActionType | AlerteActionType

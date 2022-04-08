import { AuthState } from '../types/auth';
import {
    AuthActionType, AuthSuccessAction, AuthFailAction, AuthAction, AuthStartAction,
} from '../types/actions';

const initialState: AuthState = {
    isAuthenticated: false,
    isRefreshing: false,
    isDoctor: false,
    error: undefined,
    loading: false,
};

const authStart = (state: AuthState, action: AuthStartAction): AuthState => ({
    ...state,
    isAuthenticated: false,
    isRefreshing: action.isRefreshing,
    isDoctor: false,
    error: undefined,
    loading: true,
});

const authSuccess = (state: AuthState, action: AuthSuccessAction): AuthState => ({
    ...state,
    isAuthenticated: true,
    isRefreshing: false,
    isDoctor: action.isDoctor,
    error: undefined,
    loading: false,
});

const authFail = (state: AuthState, action: AuthFailAction): AuthState => ({
    ...state,
    isRefreshing: false,
    isAuthenticated: false,
    isDoctor: false,
    error: action.error,
    loading: false,
});

const authLogout = (state: AuthState): AuthState => ({
    ...state,
    isRefreshing: false,
    isAuthenticated: false,
    isDoctor: false,
});

/**
 * Met à jour le store en fonction de l'action dispatch
 * @param {*} state: Etat du store (token, error, loading)
 * @param {*} action: action envoyé au reducer, celà permet de mettre à jour le store
 */
// eslint-disable-next-line default-param-last
const authReducer = (state = initialState, action: AuthActionType): AuthState => {
    switch (action.type) {
    case AuthAction.AUTH_START:
        return authStart(state, action);
    case AuthAction.AUTH_SUCCESS:
        return authSuccess(state, action);
    case AuthAction.AUTH_FAIL:
        return authFail(state, action);
    case AuthAction.AUTH_LOGOUT:
        return authLogout(state);
    default:
        return state;
    }
};

export default authReducer;

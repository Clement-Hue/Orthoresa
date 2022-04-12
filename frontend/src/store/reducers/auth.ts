import { AuthState } from 'store/types/states';
import {
    AuthActionType, AuthSuccessAction, AuthAction, AuthStartAction,
} from '../types/actions';

const initialState: AuthState = {
    role: null,
    isRefreshing: false,
};

const authStart = (state: AuthState, action: AuthStartAction): AuthState => ({
    ...state,
    role: null,
    isRefreshing: action.payload.isRefreshing,
});

const authSuccess = (state: AuthState, action: AuthSuccessAction): AuthState => ({
    ...state,
    isRefreshing: false,
    role: action.payload.role,
});

const authFail = (state: AuthState): AuthState => ({
    ...state,
    role: null,
    isRefreshing: false,
});

const authLogout = (state: AuthState): AuthState => ({
    ...state,
    role: null,
    isRefreshing: false,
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
        return authFail(state);
    case AuthAction.AUTH_LOGOUT:
        return authLogout(state);
    default:
        return state;
    }
};

export default authReducer;

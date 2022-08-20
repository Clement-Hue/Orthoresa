import { Dispatch } from 'redux';
import * as api from 'api';
import { UserType } from 'types';
import TokenStorage from 'store/token-storage';
import {
    AppActions, AuthAction, AuthFailAction, AuthLogoutAction, AuthStartAction, AuthSuccessAction,
} from '../types/actions';
import store from '../store';

export const authStart: AuthStartAction = {
    type: AuthAction.AUTH_START,
};

export const authSuccess = (role: UserType): AuthSuccessAction => ({
    type: AuthAction.AUTH_SUCCESS,
    payload: { role },
});

export const authFail: AuthFailAction = {
    type: AuthAction.AUTH_FAIL,
};

export const authLogout: AuthLogoutAction = {
    type: AuthAction.AUTH_LOGOUT,
};

/**
 * Action de déconnection, retire du store le token et l'expirationDate
 */
export const logout = () => (dispatch: Dispatch<AppActions>) => {
    localStorage.clear();
    dispatch(authLogout);
};

/**
 * Connecte l'utilisateur au serveur et lui affecte un token.
 * SI c'est une ortho, on connecte l'ortho au socket et on charge le nombre de nouveau
 * rendez-vous et patient
 * @param {*} email: email de l'utilisateur
 * @param {*} password: mot de passe de l'utilisateur
 */
export const authLogin = (email: string, password: string) => async (
    dispatch: Dispatch<AppActions>,
) => {
    try {
        dispatch(authStart);
        const data = await api.getTokens({ email, password });
        // on store les tokens
        TokenStorage.storeToken(data.access);
        TokenStorage.storeRefreshToken(data.refresh);
        const { role } = await api.getRole();
        dispatch(authSuccess(role));
        return role;
    } catch (error) {
        dispatch(authFail);
        throw error;
    }
};

/**
 * Auto connecte l'utilisateur au rafraichissement de page si son refresh token est
 * toujours valide.
 * Sinon le déconnecte
 * Rafraichit le refresh token
 */
export const autoLogin = () => async (dispatch: Dispatch<AppActions>) => {
    try {
        dispatch(authStart);
        const data = await api.refreshRefreshToken(TokenStorage.getRefreshToken()!);
        TokenStorage.storeRefreshToken(data.refresh);
        const { role } = await api.getRole();
        dispatch(authSuccess(role));
        return role;
    } catch (error) {
        dispatch(authFail);
        store.dispatch(logout());
        return error;
    }
};

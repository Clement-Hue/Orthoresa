import { Dispatch } from 'redux';
import * as api from 'api';
import { UserType } from 'types';
import TokenStorage from '../tokenStorage';
import {
    AppActions, AuthAction, AuthFailAction, AuthLogoutAction, AuthStartAction, AuthSuccessAction,
} from '../types/actions';
import store from '../store';

export const authStart = (isRefreshing = false): AuthStartAction => ({
    type: AuthAction.AUTH_START,
    payload: { isRefreshing },
});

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
export const authLogin = (email: string, password: string) => (
    dispatch: Dispatch<AppActions>,
) => new Promise<UserType>((resolve, reject) => {
    dispatch(authStart());
    api.getTokens({
        email,
        password,
    }).then(async (data) => {
        // on store les tokens
        TokenStorage.storeToken(data.access);
        TokenStorage.storeRefreshToken(data.refresh);
        const { role } = await api.getRole();
        dispatch(authSuccess(role));
        resolve(role);
    })
        .catch((error) => {
            reject(error);
            dispatch(authFail);
        });
});

/**
 * Auto connecte l'utilisateur au rafraichissement de page si son refresh token est
 * toujours valide.
 * Sinon le déconnecte
 * Rafraichit le refresh token
 */
export const autoLogin = () => (dispatch: Dispatch<AppActions>) => new Promise<UserType>(
    (resolve) => {
        dispatch(authStart(true));
        api.refreshRefreshToken(TokenStorage.getRefreshToken()!)
            .then(async (data) => {
                TokenStorage.storeRefreshToken(data.refresh);
                const { role } = await api.getRole();
                dispatch(authSuccess(role));
                resolve(role);
            })
            .catch((error) => {
                dispatch(authFail);
                store.dispatch(logout());
            });
    },
);

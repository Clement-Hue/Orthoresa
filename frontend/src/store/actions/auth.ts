import axios from 'axios';
import { Dispatch } from 'redux';
import * as api from 'api';
import TokenStorage from '../tokenStorage';
import {
    AppActions, AuthAction,
} from '../types/actions';
import store, { AppState } from '../store';

export const authStart = (isRefreshing = false): AppActions => ({
    type: AuthAction.AUTH_START,
    isRefreshing,
});

export const authSuccess = (isDoctor: boolean): AppActions => ({
    type: AuthAction.AUTH_SUCCESS,
    isDoctor,
});

export const authFail = (error: { [key:string]: string | undefined}): AppActions => ({
    type: AuthAction.AUTH_FAIL,
    error,
});

export const authLogout = ():AppActions => ({
    type: AuthAction.AUTH_LOGOUT,
});

/**
 * Action de déconnection, retire du store le token et l'expirationDate
 */
export const logout = () => (dispatch: Dispatch<AppActions>, getState: () => AppState) => {
    localStorage.clear();
    dispatch(authLogout());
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
) => new Promise((resolve, reject) => {
    dispatch(authStart());
    api.login({
        email,
        password,
    }).then(async (data) => {
        // on store les tokens
        TokenStorage.storeToken(data.access);
        TokenStorage.storeRefreshToken(data.refresh);
        const { role } = await api.getRole();
        dispatch(authSuccess(role === 'Doctor'));
        resolve(role === 'Doctor');
    })
        .catch((error) => {
            reject(error);
            dispatch(authFail(error));
        });
});

/**
 * Auto connecte l'utilisateur au rafraichissement de page si son refresh token est
 * toujours valide.
 * Sinon le déconnecte
 * Rafraichit le refresh token
 */
export const autoLogin = () => (dispatch: Dispatch<AppActions>) => new Promise(
    (resolve) => {
        dispatch(authStart(true));
        axios.post('/api/auth/verify/', {
            token: TokenStorage.getRefreshToken(),
        })
            .then((response) => {
                const { data } = response;
                const { isOrtho } = data;
                TokenStorage.storeRefreshToken(data.refresh);
                dispatch(authSuccess(isOrtho));
                resolve(response);
            })
            .catch((error) => {
                dispatch(authFail(error));
                store.dispatch(logout());
            });
    },
);

import axios from 'axios';
import { Dispatch } from 'redux';
import * as api from 'api';
import WebSocket from 'utils/websocket';
import TokenStorage from '../tokenStorage';
import {
    AppActions, AuthAction,
} from '../types/actions';
import * as actionsAlerte from '#actions/alerte';
import store, { AppState } from '../store';

// on set le endpoint
const loc = window.location;
let wsStart = 'ws://';
const { port } = loc;
if (loc.protocol === 'https:') {
    wsStart = 'wss://';
}
let endpoint = `${wsStart + loc.hostname}:${port}/`;
if (process.env.NODE_ENV === 'development') { // connect le websocket au port 8000 en dev
    endpoint = process.env.REACT_APP_WEBSOCKET!;
}

/*-------------------------------------*/

/**
 * Connection au websocket quand on rafriachit ou on se connecte
 */
const connectWebsocket = () => (dispatch: Dispatch<AppActions>) => {
    // essaie de reconnecter le websocket en cas d'erreur
    const options = {
        connectionTimeout: 1000,
        maxRetries: 10,
    };
    const token = TokenStorage.getRefreshToken();
    const socket = new WebSocket(endpoint, token, options);
    socket.connect();
    dispatch(actionsAlerte.socketMessage(socket));
    socket.onMessage((data) => {
        dispatch(actionsAlerte.socketMessage(socket, data));
    });
};

export const authStart = (isRefreshing = false): AppActions => ({
    type: AuthAction.AUTH_START,
    isRefreshing,
});

export const authSuccess = (isOrtho: boolean): AppActions => ({
    type: AuthAction.AUTH_SUCCESS,
    isOrtho,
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
    const { socket } = getState().alerteReducer;
    if (socket) socket.close();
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
        if (role === 'Doctor') {
            store.dispatch(connectWebsocket()); // connection websocket si l'user est ortho
        }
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
                if (isOrtho) {
                    store.dispatch(connectWebsocket()); // connection websocket si l'user est ortho
                }
                dispatch(authSuccess(isOrtho));
                resolve(response);
            })
            .catch((error) => {
                dispatch(authFail(error));
                store.dispatch(logout());
            });
    },
);

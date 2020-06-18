import axios from 'axios';
import ReconnectingWebSocket, { Event, ErrorEvent } from 'reconnecting-websocket';
import { Dispatch } from 'redux';
import TokenStorage from '../tokenStorage';
import {
    AppActions, AuthAction,
} from '../types/actions';
import * as actionsAlerte from '#actions/alerte';
import store, { AppState } from '../store';

// on set le endpoint
const loc = window.location;
let wsStart = 'ws://';
let { port } = loc;
if (loc.protocol === 'https:') {
    wsStart = 'wss://';
    port = String(8443);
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
    const socket = new ReconnectingWebSocket(`${endpoint}?token=${token}`, undefined, options);
    dispatch(actionsAlerte.socketMessage(socket));
    // websocket onopen event listener
    socket.onopen = (e: Event) => { console.log('connecté', e); };
    socket.onmessage = (e: MessageEvent) => {
        const data = JSON.parse(e.data);
        dispatch(actionsAlerte.socketMessage(socket, data));
    };
    // websocket onclose event listener
    socket.onclose = () => { console.log('Socket fermé'); };

    // websocket onerror event listener
    socket.onerror = (error: ErrorEvent) => { console.error('le socket a rencontré une erreur', error); };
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
    axios.post('/auth/jwt/create/', {
        email,
        password,
    })
        .then((response) => {
            const { data } = response;
            const { isOrtho } : { isOrtho: boolean} = data;
            // on store les tokens et le role
            TokenStorage.storeToken(data.access);
            TokenStorage.storeRefreshToken(data.refresh);
            if (isOrtho) {
                store.dispatch(connectWebsocket()); // connection websocket si l'user est ortho
                dispatch(actionsAlerte.nbNewPatient(data.notifications.nb_newPatient));
                dispatch(actionsAlerte.nbNewRdv(data.notifications.nb_newRdv));
            }
            dispatch(authSuccess(isOrtho));
            resolve(isOrtho);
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
    (resolve, reject) => {
        dispatch(authStart(true));
        axios.post('/auth/jwt/verify/', {
            token: TokenStorage.getRefreshToken(),
        })
            .then((response) => {
                const { data } = response;
                const { isOrtho } = data;
                TokenStorage.storeRefreshToken(data.refresh);
                if (isOrtho) {
                    store.dispatch(connectWebsocket()); // connection websocket si l'user est ortho
                    dispatch(actionsAlerte.nbNewPatient(data.notifications.nb_newPatient));
                    dispatch(actionsAlerte.nbNewRdv(data.notifications.nb_newRdv));
                }
                dispatch(authSuccess(isOrtho));
                resolve(response);
            })
            .catch((error) => {
                reject(error);
                dispatch(authFail(error));
                store.dispatch(logout());
            });
    },
);

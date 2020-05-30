import axios from 'axios';
import SecureLS from 'secure-ls';
import ReconnectingWebSocket from 'reconnecting-websocket';
import TokenStorage from '../tokenStorage';
import * as actionTypes from '#actions/actionTypes';
import * as actions_alerte from '#actions/alerte';

// on set le endpoint
const loc = window.location;
let wsStart = 'ws://';
let { port } = loc;
if (loc.protocol === 'https:') {
    wsStart = 'wss://';
    port = 8443;
}
let endpoint = `${wsStart + loc.hostname}:${port}/`;
if (process.env.NODE_ENV === 'development') { // connect le websocket au port 8000 en dev
    endpoint = process.env.REACT_APP_WEBSOCKET;
}

/*-------------------------------------*/

export const authStart = () => ({
    type: actionTypes.AUTH_START,
});

export const authSuccess = (is_ortho) => ({
    type: actionTypes.AUTH_SUCCESS,
    is_ortho,
});

export const authFail = (error) => ({
    type: actionTypes.AUTH_FAIL,
    error,
});

export const authLogout = () => ({
    type: actionTypes.AUTH_LOGOUT,
});
/**
 * Action de déconnection, retire du store le token et l'expirationDate
 */
export const logout = () => (dispatch, getState) => {
    const { socket } = getState().alerteReducer;
    if (socket !== null) socket.close();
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
export const authLogin = (email, password) => (dispatch) => new Promise((resolve, reject) => {
    dispatch(authStart());
    axios.post('/auth/jwt/create/', {
        email,
        password,
    })
        .then((response) => {
            console.log(response);
            const ls = new SecureLS();
            const { data } = response;
            const { is_ortho } = data;
            // on store les tokens et le role
            TokenStorage.storeToken(response.data.access);
            TokenStorage.storeRefreshToken(response.data.refresh);
            ls.set('role', (is_ortho) ? 'orthophoniste' : 'patient');
            if (is_ortho) {
                dispatch(connect_websocket()); // connection websocket si l'user est ortho
                dispatch(actions_alerte.nb_newPatient(data.notifications.nb_newPatient));
                dispatch(actions_alerte.nb_newRdv(data.notifications.nb_newRdv));
            }
            dispatch(authSuccess(is_ortho));
            resolve(response);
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
 */
export const autoLogin = () => (dispatch, getState) => {
    axios.post('/auth/jwt/verify/', {
        token: TokenStorage.getRefreshToken(),
    })
        .then((response) => {
            const { is_ortho } = getState().authReducer;
            const { data } = response;
            if (is_ortho) {
                dispatch(connect_websocket()); // connection websocket si l'user est ortho
                dispatch(actions_alerte.nb_newPatient(data.notifications.nb_newPatient));
                dispatch(actions_alerte.nb_newRdv(data.notifications.nb_newRdv));
            }
            dispatch(authSuccess(is_ortho));
        })
        .catch((error) => {
            dispatch(logout());
        });
};


/**
 * Connection au websocket quand on rafriachit ou on se connecte
 */
const connect_websocket = () => (dispatch) => {
    // essaie de reconnecter le websocket en cas d'erreur
    const options = {
        connectionTimeout: 1000,
        maxRetries: 10,
    };
    const token = TokenStorage.getRefreshToken();
    const socket = new ReconnectingWebSocket(`${endpoint}?token=${token}`, null, options);
    dispatch(actions_alerte.socket_message(null, socket));
    // websocket onopen event listener
    socket.onopen = (e) => {
        console.log('connecté', e);
    };
    socket.onmessage = (e) => {
        const data = JSON.parse(e.data);
        dispatch(actions_alerte.socket_message(data, socket));
    };
    // websocket onclose event listener
    socket.onclose = (e) => {
        console.log('Socket fermé');
    };

    // websocket onerror event listener
    socket.onerror = (error) => {
        console.error('le socket a rencontré une erreur', error);
    };
};

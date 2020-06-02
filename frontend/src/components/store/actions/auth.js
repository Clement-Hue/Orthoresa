import axios from 'axios';
import SecureLS from 'secure-ls';
import ReconnectingWebSocket from 'reconnecting-websocket';
import TokenStorage from '../tokenStorage';
import * as actionTypes from '#actions/actionTypes';
import * as actionsAlerte from '#actions/alerte';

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

/**
 * Connection au websocket quand on rafriachit ou on se connecte
 */
const connectWebsocket = () => (dispatch) => {
    // essaie de reconnecter le websocket en cas d'erreur
    const options = {
        connectionTimeout: 1000,
        maxRetries: 10,
    };
    const token = TokenStorage.getRefreshToken();
    const socket = new ReconnectingWebSocket(`${endpoint}?token=${token}`, null, options);
    dispatch(actionsAlerte.socketMessage(null, socket));
    // websocket onopen event listener
    socket.onopen = (e) => {
        console.log('connecté', e);
    };
    socket.onmessage = (e) => {
        const data = JSON.parse(e.data);
        dispatch(actionsAlerte.socketMessage(data, socket));
    };
    // websocket onclose event listener
    socket.onclose = () => {
        console.log('Socket fermé');
    };

    // websocket onerror event listener
    socket.onerror = (error) => {
        console.error('le socket a rencontré une erreur', error);
    };
};


export const authStart = () => ({
    type: actionTypes.AUTH_START,
});

export const authSuccess = (isOrtho) => ({
    type: actionTypes.AUTH_SUCCESS,
    isOrtho,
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
            const ls = new SecureLS();
            const { data } = response;
            const { isOrtho } = data;
            // on store les tokens et le role
            TokenStorage.storeToken(data.access);
            TokenStorage.storeRefreshToken(data.refresh);
            ls.set('role', (isOrtho) ? 'orthophoniste' : 'patient');
            if (isOrtho) {
                dispatch(connectWebsocket()); // connection websocket si l'user est ortho
                dispatch(actionsAlerte.nbNewPatient(data.notifications.nb_newPatient));
                dispatch(actionsAlerte.nbNewRdv(data.notifications.nb_newRdv));
            }
            dispatch(authSuccess(isOrtho));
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
 * Rafraichit le refresh token
 */
export const autoLogin = () => (dispatch, getState) => {
    axios.post('/auth/jwt/verify/', {
        token: TokenStorage.getRefreshToken(),
    })
        .then((response) => {
            const { isOrtho } = getState().authReducer;
            const { data } = response;
            TokenStorage.storeRefreshToken(data.refresh);
            if (isOrtho) {
                dispatch(connectWebsocket()); // connection websocket si l'user est ortho
                dispatch(actionsAlerte.nbNewPatient(data.notifications.nb_newPatient));
                dispatch(actionsAlerte.nbNewRdv(data.notifications.nb_newRdv));
            }
            dispatch(authSuccess(isOrtho));
        })
        .catch(() => {
            dispatch(logout());
        });
};

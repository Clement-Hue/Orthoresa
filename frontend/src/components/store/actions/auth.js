import * as actionTypes from './actionTypes';
import axios from 'axios';
import TokenStorage from "../tokenStorage";
import SecureLS from 'secure-ls';
import ReconnectingWebSocket from 'reconnecting-websocket';
import * as actions_alerte from "./alerte"

// on set le endpoint
const loc = window.location
let wsStart = "ws://"  
let port = loc.port
if (loc.protocol === "https:"){
    wsStart = "wss://"
    port = 8443
}
let endpoint = wsStart + loc.hostname +`:${port}/`
if (process.env.NODE_ENV === "development"){ // connect le websocket au port 8000 en dev
    endpoint = process.env.REACT_APP_WEBSOCKET
}

/*-------------------------------------*/

export const authStart = () => {
    return {
        type: actionTypes.AUTH_START
    }
};

export const authSuccess = (is_ortho) => {
    return {
        type: actionTypes.AUTH_SUCCESS,
        is_ortho,
    }
};

export const authFail = error => {
    return {
        type: actionTypes.AUTH_FAIL,
        error: error
    }
};

export const authLogout = () => {
    return {
        type: actionTypes.AUTH_LOGOUT,
    }
};
/**
 * Action de déconnection, retire du store le token et l'expirationDate
 */
export const logout = () => {
    return (dispatch,getState) => {
        let {socket} = getState().alerteReducer;
        if (socket !== null)
            socket.close();
        localStorage.clear();
        dispatch(authLogout())
    }
};


/**
 * Connecte l'utilisateur au serveur et lui affecte un token.
 * SI c'est une ortho, on connecte l'ortho au socket et on charge le nombre de nouveau
 * rendez-vous et patient
 * @param {*} email: email de l'utilisateur
 * @param {*} password: mot de passe de l'utilisateur
 */
export const authLogin = (email, password) => {
    return dispatch => new Promise((resolve, reject) => {
        dispatch(authStart());
        axios.post('/auth/jwt/create/', {
            email: email,
            password: password
        })
            .then(response => {
                let ls = new SecureLS();
                const {data} = response
                const is_ortho =  data.is_ortho
                // on store les tokens et le role
                TokenStorage.storeToken(response.data.access);
                TokenStorage.storeRefreshToken(response.data.refresh);
                ls.set("role", (is_ortho) ? "orthophoniste" : "patient");
                if (is_ortho){
                    dispatch(connect_websocket()); // connection websocket si l'user est ortho
                    dispatch(actions_alerte.nb_newPatient(data.notifications.nb_newPatient)) 
                    dispatch(actions_alerte.nb_newRdv(data.notifications.nb_newRdv))
                }
                dispatch(authSuccess(is_ortho));
                resolve(response)
            })
            .catch(error => {
                reject(error);
                dispatch(authFail(error));
            })
    })
};


/**
 * Auto connecte l'utilisateur au rafraichissement de page si son refresh token est
 * toujours valide.
 * Sinon le déconnecte
 */
export const autoLogin = () => {
    return (dispatch,getState) => new Promise((resolve,reject) => {
        axios.post('/auth/jwt/verify/', {
            token: TokenStorage.getRefreshToken()
        })
            .then(response => {
                const {is_ortho} = getState().authReducer;
                const {data} = response
                if (is_ortho){
                    dispatch(connect_websocket()); // connection websocket si l'user est ortho
                    dispatch(actions_alerte.nb_newPatient(data.notifications.nb_newPatient)) 
                    dispatch(actions_alerte.nb_newRdv(data.notifications.nb_newRdv))
                }
                dispatch(authSuccess(is_ortho));
                resolve(response);
            })
            .catch(error => {
                dispatch(logout());
                reject(error)
            })
    })
};


/**
 * Connection au websocket quand on rafriachit ou on se connecte
 */
const connect_websocket = () => {
    return dispatch => {
        // essaie de reconnecter le websocket en cas d'erreur
        const options = {
            connectionTimeout: 1000,
            maxRetries: 10,
        };
        const token = TokenStorage.getRefreshToken()
        const socket = new ReconnectingWebSocket(endpoint + `?token=${token}` ,null, options)
        dispatch(actions_alerte.socket_message(null,socket))
        // websocket onopen event listener
        socket.onopen = (e) => {
            console.log("connecté",e);
        };
        socket.onmessage = e => {
            const data = JSON.parse(e.data);
            dispatch(actions_alerte.socket_message(data,socket))
        }
        // websocket onclose event listener
        socket.onclose = e => {
            console.log("Socket fermé")
        };

        // websocket onerror event listener
        socket.onerror = error => {
            console.error( "le socket a rencontré une erreur",error);
        };
    }
};

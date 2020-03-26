import * as actionTypes from './actionTypes';
import axios from 'axios';
import TokenStorage from "../tokenStorage";
import SecureLS from 'secure-ls';
import ReconnectingWebSocket from 'reconnecting-websocket';

// on set le endpoint
const loc = window.location
let wsStart = "ws://"  
if (loc.protocol === "https:"){
    wsStart = "wss://"
}
let endpoint = wsStart + loc.host + loc.pathname
if (process.env.NODE_ENV === "development"){ // connect au port 8000 en dev
    endpoint = process.env.REACT_APP_WEBSOCKET
}

export const authStart = () => {
    return {
        type: actionTypes.AUTH_START
    }
};

export const authSuccess = (is_ortho,socket) => {
    return {
        type: actionTypes.AUTH_SUCCESS,
        is_ortho,
        socket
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
        let {socket} = getState().authReducer;
        if (socket !== null) socket.close();
        localStorage.clear();
        dispatch(authLogout())
    }
};


/**
 * Connecte l'utilisateur au serveur et lui affecte un token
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
                // on store les tokens et le role
                TokenStorage.storeToken(response.data.access);
                TokenStorage.storeRefreshToken(response.data.refresh);
                ls.set("role", (response.data.is_ortho) ? "orthophoniste" : "patient");
                const socket = connect(); // connection websocket
                dispatch(authSuccess(response.data.is_ortho,socket));
                resolve(response)
            })
            .catch(error => {
                reject(error);
                dispatch(authFail(error));
            })
    })
};


export const autoLogin = () => {
    return (dispatch,getState) => {
        axios.post('/auth/jwt/verify/', {
            token: TokenStorage.getRefreshToken()
        })
            .then(response => {
                const {is_ortho} = getState().authReducer;
                const socket = connect();
                dispatch(authSuccess(is_ortho,socket))
            })
            .catch(error => {
                dispatch(logout());
            })
    }
};


/**
 * Connection au websocket quand on rafriachit ou on se connecte
 */
const connect = () => {
    const options = {
        connectionTimeout: 1000,
        maxRetries: 10,
    };
    const token = TokenStorage.getRefreshToken()
    const socket = new ReconnectingWebSocket(endpoint ,`${token}`, options)
    // websocket onopen event listener
    socket.onopen = (e) => {
        console.log("connecté",e);

//        const data = {
//            connected: true,
//            message:"salut"
//        }
//        socket.send( JSON.stringify(data))
        socket.onmessage = (event) => {
            console.log(JSON.parse(event.data))
        }
    };

    // websocket onclose event listener
    socket.onclose = e => {
        console.log("Socket fermé")
    };

    // websocket onerror event listener
    socket.onerror = error => {
        console.error(
            "le socket a rencontré une erreur: ",
        );

        socket.close();
    };
    return socket;
};

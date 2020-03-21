import * as actionTypes from './actionTypes';
import axios from 'axios';
import TokenStorage from "../tokenStorage";
import SecureLS from 'secure-ls';

export const authStart = () => {
    return {
        type: actionTypes.AUTH_START
    }
};

export const authSuccess = is_ortho => {
    return {
        type: actionTypes.AUTH_SUCCESS,
        is_ortho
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
    return dispatch => {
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
                TokenStorage.storeToken(response.data.access);
                TokenStorage.storeRefreshToken(response.data.refresh);
                ls.set("role", (response.data.is_ortho) ? "orthophoniste" : "patient");
                dispatch(authSuccess(response.data.is_ortho));
                resolve(response)
            })
            .catch(error => {
                reject(error);
                dispatch(authFail(error));
            })
    })
};


export const autoLogin = () => {
    return dispatch => {
        axios.post('/auth/jwt/verify/', {
            token: TokenStorage.getRefreshToken()
        })
            .catch(error => {
                dispatch(logout());
            })
    }
};

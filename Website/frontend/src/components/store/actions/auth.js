import axiosAuth from "../../Axios";
import * as actionTypes from './actionTypes';
import axios from 'axios';

export const authStart = () => {
    return {
        type: actionTypes.AUTH_START
    }
}

export const authSuccess = () => {
    return {
        type: actionTypes.AUTH_SUCCESS,
    }
}

export const authFail = error => {
    return {
        type: actionTypes.AUTH_FAIL,
        error: error
    }
}

export const authLogout = () => {
    return {
        type: actionTypes.AUTH_LOGOUT,
    }
}
/**
 * Action de déconnection, retire du store le token et l'expirationDate
 */
export const logout = () => {
    return dispatch => {
        localStorage.clear()
        dispatch(authLogout())
    }
}


/**
 * Connecte l'utilisateur à la Base de donnée et lui affecte un token
 * @param {*} email: email de l'utilisateur
 * @param {*} password: mot de passe de l'utilisateur
 */
export const authLogin = (email, password) => {
    return dispatch => new Promise((resolve,reject) => {
        dispatch(authStart());
        axios.post('/auth/jwt/create/', {
            email: email,
            password: password
        })
        .then(response => {
            const token = response.data.access
            const refresh_token = response.data.refresh
            localStorage.setItem('token',token);
            localStorage.setItem('refresh_token',refresh_token);
            dispatch(authSuccess());
            resolve(response)
        })
        .catch(error => {
            reject(error)
            dispatch(authFail(error));
        })
    })
}



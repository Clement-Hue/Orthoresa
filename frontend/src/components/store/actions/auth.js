import * as actionTypes from './actionTypes';
import axios from 'axios';
import axiosAuth from "../../Axios"
import TokenStorage from "../tokenStorage";
import SecureLS from 'secure-ls';

export const authStart = () => {
    return {
        type: actionTypes.AUTH_START
    }
}

export const authSuccess = is_ortho => {
    return {
        type: actionTypes.AUTH_SUCCESS,
        is_ortho 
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
 * Action d'alert d'un nouveau patient non active 
 * @param {bool} nonActive_patient 
 */
export const  alert_newPatient = (nonActive_patient) => {
    return {
        type: actionTypes.NEW_PATIENT,
        new_patient: nonActive_patient 
    }
}


/**
 * Connecte l'utilisateur au serveur et lui affecte un token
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
            var ls = new SecureLS()
            TokenStorage.storeToken(response.data.access)
            TokenStorage.storeRefreshToken(response.data.refresh)
            ls.set("role",(response.data.is_ortho) ? "orthophoniste" : "patient")
            dispatch(authSuccess(response.data.is_ortho));
            resolve(response)
        })
        .catch(error => {
            reject(error)
            dispatch(authFail(error));
        })
    })
}


export const autoLogin = () => {
    return dispatch => {
        axios.post('/auth/jwt/verify/',{
            token:TokenStorage.getRefreshToken()
        })
        .catch(error => {
            dispatch(logout());
        })
    }
}

export const alert_nonActive_patient = () => {
    return (dispatch,getState) => {
        const {is_ortho} = getState()
        if (!is_ortho)
            return
        axiosAuth.get("/ortho/patient/alert_nonActive/") 
        .then(response => {
            const {nonActive_patient} = response.data
            dispatch(alert_newPatient(nonActive_patient));
        })
    }
}
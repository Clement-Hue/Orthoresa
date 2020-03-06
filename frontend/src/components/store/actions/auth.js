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
 * Action d'alert d'un nouveau patient non active, indique le nombre de patient
 * non activé
 * @param {int} nonActive_patient 
 */
export const  alert_newPatient = (nonActive_patient) => {
    return {
        type: actionTypes.NEW_PATIENT,
        new_patient: nonActive_patient 
    }
}

/**
 * Alerte en cas de rendez-vous non confirmé: indique le nombre de rendez-vous non confirmé
 * @param {int} rdv_nonConfirme 
 */
export const  alert_newRdv = (rdv_nonConfirme) => {
    return {
        type: actionTypes.NEW_RDV,
        new_rdv: rdv_nonConfirme 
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

export const alert_rdv_nonConfirme = () => {
    return (dispatch,getState) => {
        const {is_ortho} = getState()
        if (!is_ortho)
            return
        axiosAuth.get("/ortho/rendez_vous/alert_nonConfirme/")
        .then(response => {
            const {rdv_nonConfirme} = response.data;
            dispatch(alert_newRdv(rdv_nonConfirme));
        })
        .catch(error => {
            console.log(error)
        })
    }
}
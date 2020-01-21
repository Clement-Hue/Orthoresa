import axios from 'axios';
import * as actionTypes from './actionTypes';

export const authStart = () => {
    return {
        type: actionTypes.AUTH_START
    }
}

export const authSuccess = (token,refresh_token) => {
    return {
        type: actionTypes.AUTH_SUCCESS,
        token: token,
        refresh_token :refresh_token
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
    localStorage.removeItem('token');
    return  dispatch =>  {
        axios.post('auth/logout/')
        .then(response => {
            dispatch(authLogout())
        })
        .catch(error => {
            console.log(error)
            dispatch(authFail(error))
        })
    };
}

/**
 * Connecte l'utilisateur à la Base de donnée et lui affecte un token
 * @param {*} email: email de l'utilisateur
 * @param {*} password: mot de passe de l'utilisateur
 */
export const authLogin = (email, password) => {
    return dispatch => {
        dispatch(authStart());
        axios.post('/auth/token/', {
            email: email,
            password: password
        })
        .then(response => {
            const token = response.data.access
            const refresh_token = response.data.refresh
            localStorage.setItem('token',token);
            localStorage.setItem('refresh_token',refresh_token);
            dispatch(authSuccess(token,refresh_token));
        })
        .catch(error => {
            console.log(error)
            dispatch(authFail(error));
        })
    }
}
/**
 * Inscrit l'utilistaeur dans la Base de donnée et lui affecte un token
 * @param {*} nom: nom de l'utilisateur
 * @param {*} prenom: prénom de l'utilisateur 
 * @param {*} email: email de l'utilisateur 
 * @param {*} numero_tel numéro de téléphone de l'utilisateur (facultatif) 
 * @param {*} password: mot de passe de l'utilisateur 
 * @param {*} password_confirm: mot de passe confirmé 
 */
export const authSignup = (nom,prenom, email,numero_tel, password, password_confirm) => {
    return dispatch => {
        dispatch(authStart());
        axios.post('/auth/registration/', {
            nom: nom,
            prenom: prenom,
            email: email,
            numero_tel: numero_tel,
            password: password,
            password_confirm: password_confirm 
        })
        .then(response => {
            const token = response.data.token
            const refresh_token = response.data.refresh
            localStorage.setItem('token',token);
            localStorage.setItem('refresh_token',refresh_token);
            dispatch(authSuccess(token,refresh_token))
        })
        .catch(err => {
            console.log(error)
            dispatch(authFail(err))
        })
    }
}

export const authCheckState = () => {
    return dispatch => {
        const token = localStorage.getItem('token');
        if (token === undefined) {
            dispatch(logout());
            return;
        }
        const expirationDate = new Date(localStorage.getItem('expirationDate'));
        if (expirationDate <= new Date()) {
            dispatch(logout());
            return;
        }
        dispatch(authSuccess(token));
        dispatch(checkAuthTimeout( (expirationDate.getTime() - new Date().getTime()) / 1000) );
    }
}

import axios from 'axios';
import * as actionTypes from './actionTypes';

export const authStart = () => {
    return {
        type: actionTypes.AUTH_START
    }
}

export const authSuccess = (token,is_ortho) => {
    return {
        type: actionTypes.AUTH_SUCCESS,
        token: token,
        is_ortho: is_ortho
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
    localStorage.removeItem('expirationDate');
    localStorage.removeItem('is_ortho');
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
 * Déconnecte automatiquement l'utilisateur après l'expriationDate 
 * @param {*} expirationTime: Temps après lequel l'utilisateur est déconnecté
 */
export const checkAuthTimeout = expirationTime => {
    return dispatch => {
        setTimeout(() => {
            dispatch(logout());
        }, expirationTime * 1000)
    }
}

/**
 * Connecte l'utilisateur à la Base de donnée et lui affecte un token
 * @param {*} email: email de l'utilisateur
 * @param {*} password: mot de passe de l'utilisateur
 */
export const authLogin = (email, password) => {
    return dispatch => {
        dispatch(authStart());
        axios.post('/auth/login/', {
            email: email,
            password: password
        })
        .then(response => {
            const token = response.data.key;
            const expirationDate = new Date(new Date().getTime() + 3600 * 1000);
            const is_ortho = response.data.is_ortho
            localStorage.setItem('token', token);
            localStorage.setItem('expirationDate', expirationDate);
            localStorage.setItem('is_ortho',is_ortho)
            dispatch(authSuccess(token,is_ortho));
            dispatch(checkAuthTimeout(3600));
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
            const token = response.data.key;
            const expirationDate = new Date(new Date().getTime() + 3600 * 1000);
            localStorage.setItem('token', token);
            localStorage.setItem('expirationDate', expirationDate);
            localStorage.setItem('is_ortho',JSON.stringify(response.data.is_ortho))
            dispatch(authSuccess(token,is_ortho));
            dispatch(checkAuthTimeout(3600));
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
        const is_ortho = JSON.parse(localStorage.getItem('is_ortho'));
        if (token === undefined) {
            dispatch(logout());
            return;
        }
        const expirationDate = new Date(localStorage.getItem('expirationDate'));
        if (expirationDate <= new Date()) {
            dispatch(logout());
            return;
        }
        dispatch(authSuccess(token,is_ortho));
        dispatch(checkAuthTimeout( (expirationDate.getTime() - new Date().getTime()) / 1000) );
    }
}

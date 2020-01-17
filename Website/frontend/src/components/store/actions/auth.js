import * as actionTypes from './actionTypes';
import axios from 'axios';

export const authStart = () => {
    return{
        type: actionTypes.AUTH_START
    }
}

export const authSuccess = token => {
    return{
        type: actionTypes.AUTH_SUCCESS,
        token: token
    }
}


export const authFail = error => {
    return{
        type: actionTypes.AUTH_FAIL,
        erros: error
    }
}

export const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('expirationDate');
    return {
        type: actionTypes.AUTH_LOGOUT
    }
}

export const checkAuthTimeout = expirationTime => {
    return dispatch => {
        setTimeout(() => {
           dispatch(logout()) 
        },expirationTime * 1000)
    }
}

export const authLogin = (email,password) => {
    return dispatch => {
        dispatch(authStart);
        axios.post('/api/connexion/',{
            "email": email,
            "password": password
        }).then(response => {
            const token = response.data.key;
            const expirationDate = new Date(new Date().getTime() + 3600*1000);
            localStorage.setItem('token',token);
            localStorage.setItem('expirationDate',expirationDate);
            dispatch(authSuccess(token));
            dispatch(checkAuthTimeout(3600));
        }).catch(error => {
            dispatch(authFail(error))
        })
    }
}

export const signup = (nom,prenom,email,numero_tel,password,passowrd_confirm) => {
    return dispatch => {
        dispatch(authStart);
        axios.post('/api/inscription/',{
            "nom": nom,
            'prenom': prenom,
            "numero_tel": numero_tel,
            "email": email,
            "password": password,
            "passowrd_confirm": passowrd_confirm
        }).then(response => {
            const token = response.data.key;
            const expirationDate = new Date(new Date().getTime() + 3600*1000);
            localStorage.setItem('token',token);
            localStorage.setItem('expirationDate',expirationDate);
            dispatch(authSuccess(token));
            dispatch(checkAuthTimeout(3600));
        }).catch(error => {
            dispatch(authFail(error))
        })
    }
}

export const authCheckState = () => {
    return dispatch => {
        const token = localStorage.getItem('token');
        if (token === undefined){
            dispatch(logout())
        }else{
            const expirationDate = new Date(localStorage.getItem('expirationDate'));
            if (expirationDate <= Date()){
                dispatch(logout())
            }else{
                dispatch(authSuccess(token))
                dispatch(checkAuthTimeout((expirationDate.getTime) - new Date().getTime()) / 1000)
            }
        }
    }
}
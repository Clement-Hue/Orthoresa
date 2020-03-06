import * as actionTypes from '../actions/actionTypes';
import { updateObject } from '../utility';
import TokenStorage from "../tokenStorage"

const initialState = {
    isAuthenticated: TokenStorage.isAuthenticated(),
    is_ortho: TokenStorage.is_ortho(),
    error: null, 
    loading: false,
}

const authStart = (state, action) => {
    return updateObject(state, {
        isAuthenticated: false,
        is_ortho: false,
        error: null,
        loading: true
    });
}

const authSuccess = (state, action) => {
    return updateObject(state, {
        isAuthenticated: true,
        is_ortho: action.is_ortho,
        error: null,
        loading: false,
    });
}

const authFail = (state, action) => {
    return updateObject(state, {
        isAuthenticated: false,
        is_ortho: false,
        error: action.error,
        loading: false
    });
}

const authLogout = (state, action) => {
    return updateObject(state, {
        isAuthenticated: false,
        is_ortho: false
    });
}

const newPatient = (state,action) => {
    return updateObject(state, {
        new_patient: action.new_patient
    })
}
const newRdv = (state,action) => {
    return updateObject(state, {
        new_rdv: action.new_rdv
    })
}

/**
 * Met à jour le store en fonction de l'action dispatch
 * @param {*} state: Etat du store (token, error, loading) 
 * @param {*} action: action envoyé au reducer, celà permet de mettre à jour le store 
 */
const authReducer = (state=initialState, action) => {
    switch (action.type) {
        case actionTypes.AUTH_START: return authStart(state, action);
        case actionTypes.AUTH_SUCCESS: return authSuccess(state, action);
        case actionTypes.AUTH_FAIL: return authFail(state, action);
        case actionTypes.AUTH_LOGOUT: return authLogout(state, action);
        case actionTypes.NEW_PATIENT: return newPatient(state,action);
        case actionTypes.NEW_RDV: return newRdv(state,action);
        default:
            return state;
    }
}

export default authReducer;
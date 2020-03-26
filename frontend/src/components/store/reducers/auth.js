import * as actionTypes from '../actions/actionTypes';
import {updateObject} from '../utility';
import TokenStorage from "../tokenStorage"

const initialState = {
    isAuthenticated: TokenStorage.isAuthenticated(),
    is_ortho: TokenStorage.is_ortho(),
    error: null,
    loading: false,
    socket: null
};

const authStart = (state, action) => {
    return updateObject(state, {
        isAuthenticated: false,
        is_ortho: false,
        error: null,
        loading: true
    });
};

const authSuccess = (state, action) => {
    return updateObject(state, {
        isAuthenticated: true,
        is_ortho: action.is_ortho,
        socket: action.socket,
        error: null,
        loading: false,
    });
};

const authFail = (state, action) => {
    return updateObject(state, {
        isAuthenticated: false,
        is_ortho: false,
        error: action.error,
        loading: false
    });
};

const authLogout = (state, action) => {
    return updateObject(state, {
        isAuthenticated: false,
        is_ortho: false,
        socket: null
    });
};


/**
 * Met à jour le store en fonction de l'action dispatch
 * @param {*} state: Etat du store (token, error, loading)
 * @param {*} action: action envoyé au reducer, celà permet de mettre à jour le store
 */
const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.AUTH_START:
            return authStart(state, action);
        case actionTypes.AUTH_SUCCESS:
            return authSuccess(state, action);
        case actionTypes.AUTH_FAIL:
            return authFail(state, action);
        case actionTypes.AUTH_LOGOUT:
            return authLogout(state, action);
        default:
            return state;
    }
};

export default authReducer;
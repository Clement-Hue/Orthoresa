import * as actionTypes from '#actions/actionTypes';
import updateObject from '../utility';
import TokenStorage from '../tokenStorage';

const initialState = {
    isAuthenticated: TokenStorage.isAuthenticated(),
    isOrtho: TokenStorage.isOrtho(),
    error: null,
    loading: false,
};

const authStart = (state) => updateObject(state, {
    isAuthenticated: false,
    isOrtho: false,
    error: null,
    loading: true,
});

const authSuccess = (state, action) => updateObject(state, {
    isAuthenticated: true,
    isOrtho: action.isOrtho,
    socket: action.socket,
    error: null,
    loading: false,
});

const authFail = (state, action) => updateObject(state, {
    isAuthenticated: false,
    isOrtho: false,
    error: action.error,
    loading: false,
});

const authLogout = (state) => updateObject(state, {
    isAuthenticated: false,
    isOrtho: false,
});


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

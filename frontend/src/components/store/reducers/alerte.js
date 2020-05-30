import * as actionTypes from '#actions/actionTypes';
import updateObject from '../utility';

const initialState = {
    newPatient: 0,
    newRdv: 0,
    socket: null,
    socketMessage: null,
};


const socketMessage = (state, action) => updateObject(state, {
    socketMessage: action.message,
    socket: action.socket,
});

/**
 * Met à jour le nombre de nouveau patient
 * @param {object} state
 * @param {object} action
 */
const nb_newPatient = (state, action) => updateObject(state, {
    newPatient: action.newPatient,
});

/**
 * Met à jour le nombre de nouveau rendez-vous
 * @param {object} state
 * @param {object} action
 */
const nb_newRdv = (state, action) => updateObject(state, {
    newRdv: action.newRdv,
});


/**
 * Met à jour le nombre de nouveau rendez-vous et de nouveau patient
 * Emet un signal à l'agenda et à la liste des patients pour refresh
 * @param {*} state: Etat du store
 * @param {*} action: action envoyé au reducer, celà permet de mettre à jour le store
 */
const alerteReducer = (state = initialState, action) => {
    switch (action.type) {
    case actionTypes.NB_NEW_PATIENT:
        return nb_newPatient(state, action);
    case actionTypes.NB_NEW_RDV:
        return nb_newRdv(state, action);
    case actionTypes.SOCKET_MESSAGE: // stocks les messages du socket
        return socketMessage(state, action);
    default:
        return state;
    }
};


export default alerteReducer;

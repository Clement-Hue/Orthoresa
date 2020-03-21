import * as actionTypes from '../actions/actionTypes';
import {updateObject} from '../utility';

const initialState = {
    new_patient: undefined,
    new_rdv: undefined
};


/**
 * Met à jour le nombre de nouveau patient
 * @param {object} state
 * @param {object} action
 */
const nb_newPatient = (state, action) => {
    return updateObject(state, {
        new_patient: action.new_patient
    })
};

/**
 * Met à jour le nombre de nouveau rendez-vous
 * @param {object} state
 * @param {object} action
 */
const nb_newRdv = (state, action) => {
    return updateObject(state, {
        new_rdv: action.new_rdv
    })
};

/**
 * Met à jour le nombre de nouveau rendez-vous et de nouveau patient
 * @param {*} state: Etat du store
 * @param {*} action: action envoyé au reducer, celà permet de mettre à jour le store
 */
const alerteReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.NB_NEW_PATIENT:
            return nb_newPatient(state, action);
        case actionTypes.NB_NEW_RDV:
            return nb_newRdv(state, action);
        default:
            return state;
    }
};


export default alerteReducer;
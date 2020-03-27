import * as actionTypes from '../actions/actionTypes';
import {updateObject} from '../utility';

const initialState = {
    new_patient: undefined,
    new_rdv: undefined,
    refresh_agenda: false,
    refresh_listePatient: false
};

/**
 * Emet un signal à l'agenda pour lui dire de refresh
 */
const agendaMustRefresh = (state,action) => {
    return updateObject(state,{
        refresh_agenda: true
    })
}


/**
 * L'agenda a été refresh
 */
const agendaRefreshed = (state,action) => {
    return updateObject(state,{
        refresh_agenda: false
    })
}


/**
 * Emet un signal à la liste des patients pour lui dire de refresh
 */
const patientMustRefresh = (state,action) => {
    return updateObject(state,{
        refresh_listePatient: true
    })
}


/**
 * la liste des patients a été refresh
 */
const patientRefreshed = (state,action) => {
    return updateObject(state,{
        refresh_listePatient: false
    })
}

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
        case actionTypes.AGENDA_MUST_REFRESH:
            return  agendaMustRefresh(state,action);
        case actionTypes.AGENDA_REFRESHED:
            return agendaRefreshed(state,action);
        case actionTypes.PATIENT_MUST_REFRESH:
            return  patientMustRefresh(state,action);
        case actionTypes.PATIENT_REFRESHED:
            return patientRefreshed(state,action);
        default:
            return state;
    }
};


export default alerteReducer;
import { AlerteState } from '../types/alerte';
import {
    AlerteActionType, AlerteAction, NbNewPatientAction, NbNewRdvAction,
} from '../types/actions';

const initialState: AlerteState = {
    newPatient: 0,
    newRdv: 0,
};

/**
 * Met à jour le nombre de nouveau patient
 * @param {object} state
 * @param {object} action
 */
const nbNewPatient = (state: AlerteState, action: NbNewPatientAction) => ({
    ...state,
    newPatient: action.newPatient,
});

/**
 * Met à jour le nombre de nouveau rendez-vous
 * @param {object} state
 * @param {object} action
 */
const nbNewRdv = (state: AlerteState, action: NbNewRdvAction) => ({
    ...state,
    newRdv: action.newRdv,
});

/**
 * Met à jour le nombre de nouveau rendez-vous et de nouveau patient
 * Emet un signal à l'agenda et à la liste des patients pour refresh
 * @param {*} state: Etat du store
 * @param {*} action: action envoyé au reducer, celà permet de mettre à jour le store
 */
// eslint-disable-next-line default-param-last
const alerteReducer = (state = initialState, action: AlerteActionType): AlerteState => {
    switch (action.type) {
    case AlerteAction.NB_NEW_PATIENT:
        return nbNewPatient(state, action);
    case AlerteAction.NB_NEW_RDV:
        return nbNewRdv(state, action);
    default:
        return state;
    }
};

export default alerteReducer;

import { AlerteState } from '../types/alerte';
import {
    AlerteActionType, AlerteAction, SocketMessageAction, NbNewPatientAction, NbNewRdvAction,
} from '../types/actions';

const initialState: AlerteState = {
    newPatient: 0,
    newRdv: 0,
    socket: undefined,
    socketMessage: undefined,
};


const socketMessage = (state: AlerteState, action: SocketMessageAction) => ({
    ...state,
    socketMessage: action.message,
    socket: action.socket,
});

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
const alerteReducer = (state = initialState, action: AlerteActionType): AlerteState => {
    switch (action.type) {
    case AlerteAction.NB_NEW_PATIENT:
        return nbNewPatient(state, action);
    case AlerteAction.NB_NEW_RDV:
        return nbNewRdv(state, action);
    case AlerteAction.SOCKET_MESSAGE: // stocks les messages du socket
        return socketMessage(state, action);
    case AlerteAction.INCREMENT_NEW_PATIENT:
        return { ...state, newPatient: state.newPatient + 1 };
    case AlerteAction.DECREMENT_NEW_PATIENT:
        return { ...state, newPatient: state.newPatient - 1 };
    case AlerteAction.INCREMENT_NEW_RDV:
        return { ...state, newRdv: state.newRdv + action.nbRdv };
    case AlerteAction.DECREMENT_NEW_RDV:
        return { ...state, newRdv: state.newRdv - 1 };
    default:
        return state;
    }
};


export default alerteReducer;

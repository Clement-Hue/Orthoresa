import * as actionTypes from '#actions/actionTypes';

/**
 * Emet les messages du socket
 */
export const socket_message = (socket_message,socket) => {
    return {
        type: actionTypes.SOCKET_MESSAGE,
        socket_message,
        socket
    };
};

/**
 * Action d'alert d'un nouveau patient non active, indique le nombre de patient
 * non activé
 * @param {int} nonActive_patient: nombre de patient non activé de l'orthophoniste
 * connecté
 */
export const nb_newPatient = (nonActive_patient) => {
    return {
        type: actionTypes.NB_NEW_PATIENT,
        new_patient: nonActive_patient
    };
};

/**
 * Alerte en cas de rendez-vous non confirmé: indique le nombre de rendez-vous non confirmé
 * @param {int} rdv_nonConfirme: nombre de rendez-vous non confirmé de l'orthphoniste
 * connecté
 */
export const nb_newRdv = (rdv_nonConfirme) => {
    return {
        type: actionTypes.NB_NEW_RDV,
        new_rdv: rdv_nonConfirme
    };
};



/**
 * Diminue de 1 le nombre de non active patient, car un patient a été activé ou refusé.
 * Celà évite de refaire un fetch au serveur
 */
export const newPatient_minus_one = () => {
    return (dispatch, getState) => {
        const {new_patient} = getState().alerteReducer;
        dispatch(nb_newPatient(new_patient - 1));
    };
};

/**
 * Augmente de 1 le nombre de non active patient, car un nouveau patient vient de s'inscrire
 */
export const newPatient_plus_one = () => {
    return (dispatch, getState) => {
        const {new_patient} = getState().alerteReducer;
        dispatch(nb_newPatient(new_patient + 1));
    };
};

/**
 * Diminue de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdv_minus_one = () => {
    return (dispatch, getState) => {
        const {new_rdv} = getState().alerteReducer;
        dispatch(nb_newRdv(new_rdv - 1));
    };
};


/**
 * Augmente de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdv_plus_one = () => {
    return (dispatch, getState) => {
        const {new_rdv} = getState().alerteReducer;
        dispatch(nb_newRdv(new_rdv + 1));
    };
};



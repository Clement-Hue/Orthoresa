import * as actionTypes from '#actions/actionTypes';

/**
 * Emet les messages du socket
 */
export const socketMessage = (message, socket) => ({
    type: actionTypes.SOCKET_MESSAGE,
    message,
    socket,
});

/**
 * Action d'alert d'un nouveau patient non active, indique le nombre de patient
 * non activé
 * @param {int} noActivatePatient: nombre de patient non activé de l'orthophoniste
 * connecté
 */
export const nb_newPatient = (noActivatePatient) => ({
    type: actionTypes.NB_NEW_PATIENT,
    newPatient: noActivatePatient,
});

/**
 * Alerte en cas de rendez-vous non confirmé: indique le nombre de rendez-vous non confirmé
 * @param {int} noConfirmedRdv: nombre de rendez-vous non confirmé de l'orthphoniste
 * connecté
 */
export const nb_newRdv = (noConfirmedRdv) => ({
    type: actionTypes.NB_NEW_RDV,
    newRdv: noConfirmedRdv,
});


/**
 * Diminue de 1 le nombre de non active patient, car un patient a été activé ou refusé.
 * Celà évite de refaire un fetch au serveur
 */
export const newPatientMinusOne = () => (dispatch, getState) => {
    const { newPatient } = getState().alerteReducer;
    dispatch(nb_newPatient(newPatient - 1));
};

/**
 * Augmente de 1 le nombre de non active patient, car un nouveau patient vient de s'inscrire
 */
export const newPatientPlusOne = () => (dispatch, getState) => {
    const { newPatient } = getState().alerteReducer;
    dispatch(nb_newPatient(newPatient + 1));
};

/**
 * Diminue de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdvMinusOne = () => (dispatch, getState) => {
    const { newRdv } = getState().alerteReducer;
    dispatch(nb_newRdv(newRdv - 1));
};


/**
 * Augmente de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdvPlusOne = () => (dispatch, getState) => {
    const { newRdv } = getState().alerteReducer;
    dispatch(nb_newRdv(newRdv + 1));
};

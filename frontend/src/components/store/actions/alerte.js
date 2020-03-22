import * as actionTypes from './actionTypes';
import axiosAuth from "../../Axios"

/**
 * Action d'alert d'un nouveau patient non active, indique le nombre de patient
 * non activé
 * @param {int} nonActive_patient: nombre de patient non activé de l'orthophoniste
 * connecté
 */
export const alert_newPatient = (nonActive_patient) => {
    return {
        type: actionTypes.NB_NEW_PATIENT,
        new_patient: nonActive_patient
    }
};

/**
 * Alerte en cas de rendez-vous non confirmé: indique le nombre de rendez-vous non confirmé
 * @param {int} rdv_nonConfirme: nombre de rendez-vous non confirmé de l'orthphoniste
 * connecté
 */
export const alert_newRdv = (rdv_nonConfirme) => {
    return {
        type: actionTypes.NB_NEW_RDV,
        new_rdv: rdv_nonConfirme
    }
};


/**
 * Fetch le serveur pour compter le nombre de patient non active
 * Vérifie également que l'utilisateur est bien orthophoniste
 */
export const load_nb_newPatient = () => {
    return (dispatch, getState) => {
        const {is_ortho} = getState().authReducer;
        if (!is_ortho)
            return;
        axiosAuth.get("/ortho/patient/alert_nonActive/")
            .then(response => {
                const {nonActive_patient} = response.data;
                dispatch(alert_newPatient(nonActive_patient));
            })
    }
};

/**
 * Fetch le serveur pour compter le nombre de rendez-vous non confirmé dans le futur
 * Vérifie également que l'utilisateur est bien orthophoniste
 */
export const load_nb_newRdv = () => {
    return (dispatch, getState) => {
        const {is_ortho} = getState().authReducer;
        if (!is_ortho)
            return;
        axiosAuth.get("/ortho/rendez_vous/alert_nonConfirme/")
            .then(response => {
                const {rdv_nonConfirme} = response.data;
                dispatch(alert_newRdv(rdv_nonConfirme));
            })
            .catch(error => {
                console.log(error)
            })
    }
};

/**
 * Diminue de 1 le nombre de non active patient, car un patient a été activé ou refusé.
 * Celà évite de refaire un fetch au serveur
 */
export const newPatient_minus_one = () => {
    return (dispatch, getState) => {
        const {new_patient} = getState().alerteReducer;
        dispatch(alert_newPatient(new_patient - 1))
    }
};

/**
 * Diminue de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdv_minus_one = () => {
    return (dispatch, getState) => {
        const {new_rdv} = getState().alerteReducer;
        dispatch(alert_newRdv(new_rdv - 1))
    }
};


/**
 * Augmente de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdv_plus_one= () => {
    return (dispatch, getState) => {
        const {new_rdv} = getState().alerteReducer;
        dispatch(alert_newRdv(new_rdv + 1))
    }
};
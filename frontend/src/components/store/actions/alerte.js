import * as actionTypes from './actionTypes';
import axiosAuth from "../../Axios"


/**
 * Emet le signal que l'agenda doit refresh
 * @returns {{type: string}}
 */
export const agenda_must_refresh = () => {
    return {
        type: actionTypes.AGENDA_MUST_REFRESH
    }
};

/**
 * Emet le signal que l'agenda a été refresh
 * @returns {{type: string}}
 */
export const agenda_refreshed = () => {
    return {
        type: actionTypes.AGENDA_REFRESHED
    }
};

/**
 * Emet le signal que la liste des patients doit refresh
 * @returns {{type: string}}
 */
export const patient_must_refresh = () => {
    return {
        type: actionTypes.PATIENT_MUST_REFRESH
    }
};

/**
 * Emet le signal que la liste des patients a été refresh
 * @returns {{type: string}}
 */
export const patient_refreshed = () => {
    return {
        type: actionTypes.PATIENT_REFRESHED
    }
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
    }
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
    }
};


/**
 * Fetch le serveur pour compter le nombre de patient non active
 * Vérifie également que l'utilisateur est bien orthophoniste
 */
export const load_nb_newPatient = () => {
    return (dispatch, getState) => new Promise((resolve, reject) => {
        const {is_ortho} = getState().authReducer;
        const {new_patient} = getState().alerteReducer;
        if (!is_ortho)
            return;
        axiosAuth.get("/ortho/patient/alert_nonActive/")
            .then(response => {
                const {nonActive_patient} = response.data;
                dispatch(nb_newPatient(nonActive_patient));
                resolve(new_patient)
            })
            .catch(error => {
                reject(error)
            })
    })
};

/**
 * Fetch le serveur pour compter le nombre de rendez-vous non confirmé dans le futur
 * Vérifie également que l'utilisateur est bien orthophoniste
 */
export const load_nb_newRdv = () => {
    return (dispatch, getState) => new Promise((resolve, reject) =>  {
        const {is_ortho} = getState().authReducer;
        const {new_rdv} = getState().alerteReducer;
        if (!is_ortho)
            return;
        axiosAuth.get("/ortho/rendez_vous/alert_nonConfirme/")
            .then(response => {
                const {rdv_nonConfirme} = response.data;
                dispatch(nb_newRdv(rdv_nonConfirme));
                resolve(new_rdv)
            })
            .catch(error => {
                reject(error)
            })
    })
};

/**
 * Diminue de 1 le nombre de non active patient, car un patient a été activé ou refusé.
 * Celà évite de refaire un fetch au serveur
 */
export const newPatient_minus_one = () => {
    return (dispatch, getState) => {
        const {new_patient} = getState().alerteReducer;
        dispatch(nb_newPatient(new_patient - 1))
    }
};

/**
 * Augmente de 1 le nombre de non active patient, car un nouveau patient vient de s'inscrire
 */
export const newPatient_plus_one = () => {
    return (dispatch, getState) => {
        const {new_patient} = getState().alerteReducer;
        dispatch(nb_newPatient(new_patient + 1))
    }
};

/**
 * Diminue de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdv_minus_one = () => {
    return (dispatch, getState) => {
        const {new_rdv} = getState().alerteReducer;
        dispatch(nb_newRdv(new_rdv - 1))
    }
};


/**
 * Augmente de 1 le nombre de rendez-vous non confirmé
 * Celà évite de refaire un fetch au serveur
 */
export const newRdv_plus_one = () => {
    return (dispatch, getState) => {
        const {new_rdv} = getState().alerteReducer;
        dispatch(nb_newRdv(new_rdv + 1))
    }
};



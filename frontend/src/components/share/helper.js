import moment from 'moment';

/**
 * Renvoie l'erreur formater, errors contient les messages d'erreur, et errorIndicator
 * les champs où les erreurs se sont produite
 * @param {obj} error
 * @return {obj} error et errorIndicator en object
 */
export function handleError(error) {
    const errorIndicator = {};
    const errors = [];
    const listErrors = error.response?.data?.errors || [];
    listErrors.forEach((err) => {
        if (!errors.length) errors.push(err.message);
        errorIndicator[err.field] = true;
    });
    return { errors, errorIndicator };
}

/**
 *  gére les promesses proprement, renvoie un objet avec les dates ou les erreurs
 * @param {obj} promise
 */
export async function resolve(promise) {
    try {
        return Promise.resolve(await promise.then((res) => res.data));
    } catch (error) {
        return Promise.reject(handleError(error));
    }
}

/**
 * Gére l'envoie du formulaire, émet une erreur si le début est après la fin ou
 * créer les datas a envoyer ensuite à la base de déonne
 */
export function absValidator({
    dateDebut, dateFin, heureDebut, heureFin, raison,
}, success, error) {
    const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
    const endDateTime = moment(`${dateFin} ${heureFin}`).toDate();
    const errors = [];
    const errorIndicator = {};
    if (startDateTime >= endDateTime) {
        errors.push('Veuillez saisir des dates correctes');
        errorIndicator.date = true;
    }
    if (errors.length > 0) {
        return error({ errors, errorIndicator });
    }
    return success({ debut: startDateTime, fin: endDateTime, raison });
}

/**
 * Gére le formulaire, envoie une erreur en cas de début avant
 * fin ou de non selection de patient * ou parse les datas à envoyer à la Base de donnée
 */
export function rdvValidator({
    dateDebut, heureDebut, heureFin, patient = null, commentaire, confirme, raison = '',
}, success, error) {
    const errors = [];
    const errorIndicator = {};
    const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
    const endDateTime = moment(`${dateDebut} ${heureFin}`).toDate();
    if (patient === '') {
        errors.push('Veuillez choisir un patient');
        errorIndicator.patient = true;
    }
    if (startDateTime >= endDateTime) {
        errors.push('Veuillez saisir des heures correctes');
        errorIndicator.date = true;
    }
    if (errors.length > 0) {
        return error({ errors, errorIndicator });
    }
    return success({
        debut: startDateTime,
        fin: endDateTime,
        patient,
        commentaire,
        confirme,
        raison,
    });
}

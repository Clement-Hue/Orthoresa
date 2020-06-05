import moment from 'moment';

export function validateAbs({
    dateDebut, dateFin, heureDebut, heureFin, raison = '',
}) {
    const err = {};
    const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
    const endDateTime = moment(`${dateFin} ${heureFin}`).toDate();
    if (startDateTime >= endDateTime) {
        err.date = 'Veuillez saisir des dates correctes';
    }
    if (Object.keys(err).length > 0) return { err, data: null };
    const data = { debut: startDateTime, fin: endDateTime, raison };
    return { err: null, data };
}

/**
 * Gére le formulaire, envoie une erreur en cas de début avant
 * fin ou de non selection de patient * ou parse les datas à envoyer à la Base de donnée
 */
export function validateRdv({
    dateDebut, heureDebut, heureFin, patient = null, commentaire, confirme, raison = '',
}) {
    const err = {};
    const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
    const endDateTime = moment(`${dateDebut} ${heureFin}`).toDate();
    if (patient === '') {
        err.patient = 'Veuillez choisir un patient';
    }
    if (startDateTime >= endDateTime) {
        err.date = 'Veuillez saisir des heures correctes';
    }
    if (Object.keys(err).length > 0) return { err, data: null };
    const data = {
        debut: startDateTime,
        fin: endDateTime,
        patient,
        commentaire,
        confirme,
        raison,
    };
    return { err: null, data };
}

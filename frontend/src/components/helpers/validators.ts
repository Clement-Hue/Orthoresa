import moment from 'moment';
import {
    ValidatedAbsData, ValidatedRdvData, ErrorRdv, ErrorAbs, RdvData, AbsData, Mode,
} from '#interfaces';

export function validateAbs({
    dateDebut, dateFin, heureDebut, heureFin, raison = '',
}: AbsData): { err: ErrorAbs | null, data: ValidatedAbsData | null} {
    const err: ErrorAbs = {};
    const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
    const endDateTime = moment(`${dateFin} ${heureFin}`).toDate();
    if (startDateTime >= endDateTime) {
        err.date = 'Veuillez saisir des dates correctes';
    }
    if (Object.keys(err).length > 0) return { err, data: null };
    const data: ValidatedAbsData = { debut: startDateTime, fin: endDateTime, raison };
    return { err: null, data };
}

/**
 * Gére le formulaire, envoie une erreur en cas de début avant
 * fin ou de non selection de patient * ou parse les datas à envoyer à la Base de donnée
 */
export function validateRdv({ mode } : { mode: Mode}) {
    return ({
        date, heureDebut, heureFin, patientId = undefined, commentaire, confirme, raison = '',
    }: RdvData): { err: ErrorRdv | null, data: ValidatedRdvData | null} => {
        const err: ErrorRdv = {};
        const startDateTime = moment(`${date} ${heureDebut}`).toDate();
        const endDateTime = moment(`${date} ${heureFin}`).toDate();
        if (!patientId && mode === Mode.add) {
            err.patient = 'Veuillez choisir un patient';
        }
        if (startDateTime >= endDateTime) {
            err.date = 'Veuillez saisir des heures correctes';
        }
        if (Object.keys(err).length > 0) return { err, data: null };
        const data: ValidatedRdvData = {
            debut: startDateTime,
            fin: endDateTime,
            patientId,
            commentaire,
            confirme,
            raison,
        };
        return { err: null, data };
    };
}

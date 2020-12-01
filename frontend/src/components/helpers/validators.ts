import moment from 'moment';
import {
    ValidatedAbsData, ValidatedRdvData, ErrorRdv, ErrorAbs,
    RdvData, AbsData, Mode, UserData, ErrorUser,
} from '#types';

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
        if (!patientId && mode === Mode.add) err.patient = 'Veuillez choisir un patient';
        if (startDateTime >= endDateTime) err.date = 'Veuillez saisir des heures correctes';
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

export function validateUser({
    nom, prenom, email, numeroTel, orthoId, password, confirmPassword, oldPassword,
}: UserData): { err: ErrorUser | null, data: UserData | null } {
    const err: any = {};
    if (nom === '') err.nom = 'Ce champ est obligatoire';
    if (email === '') err.email = 'Ce champ est obligatoire';
    if (prenom === '') err.prenom = 'Ce champ est obligatoire';
    if (password === '') err.password = 'Ce champ est obligatoire';
    if (oldPassword === '') err.oldPassword = 'Ce champ est obligatoire';
    if (confirmPassword === '') err.confirmPassword = 'Ce champ est obligatoire';
    if (password && confirmPassword && password !== confirmPassword) {
        err.password = 'Les mots de passe ne correspondent pas';
        err.confirmPassword = 'Les mots de passe ne correspondent pas';
    }
    if (Object.keys(err).length > 0) return { err, data: null };
    const data: UserData = {
        email, nom, numeroTel, prenom, orthoId, password, oldPassword,
    };
    return { err: null, data };
}

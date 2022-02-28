import moment from 'moment';
import {
    ValidatedAbsData, ValidatedRdvData, ErrorRdv, ErrorAbs,
    RdvData, AbsData, Mode, RegistrationData, ErrorUser,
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
    const data: ValidatedAbsData = { debut: startDateTime, fin: endDateTime, reason: raison };
    return { err: null, data };
}

/**
 * Gére le formulaire, envoie une erreur en cas de début avant
 * fin ou de non selection de patient * ou parse les datas à envoyer à la Base de donnée
 */
export function validateRdv({ mode } : { mode: Mode}) {
    return ({
        date, heureDebut, heureFin, patient = undefined, comment, confirm, reason = '',
    }: RdvData): { err: ErrorRdv | null, data: ValidatedRdvData | null} => {
        const err: ErrorRdv = {};
        const startDateTime = moment(`${date} ${heureDebut}`).toDate();
        const endDateTime = moment(`${date} ${heureFin}`).toDate();
        if (!patient && mode === Mode.add) err.patient = 'Veuillez choisir un patient';
        if (startDateTime >= endDateTime) err.date = 'Veuillez saisir des heures correctes';
        if (Object.keys(err).length > 0) return { err, data: null };
        const data: ValidatedRdvData = {
            start: startDateTime,
            end: endDateTime,
            patient,
            comment: commentaire,
            confirm: confirme,
            reason: raison,
        };
        return { err: null, data };
    };
}

export function validateUser({
    lastname, firstname, email, phoneNumber, doctorId, password, confirmPassword, oldPassword,
}: RegistrationData): { err: ErrorUser | null, data: RegistrationData | null } {
    const err: any = {};
    if (lastname === '') err.nom = 'Ce champ est obligatoire';
    if (email === '') err.email = 'Ce champ est obligatoire';
    if (firstname === '') err.prenom = 'Ce champ est obligatoire';
    if (password === '') err.password = 'Ce champ est obligatoire';
    if (oldPassword === '') err.oldPassword = 'Ce champ est obligatoire';
    if (confirmPassword === '') err.confirmPassword = 'Ce champ est obligatoire';
    if (password && confirmPassword && password !== confirmPassword) {
        err.password = 'Les mots de passe ne correspondent pas';
        err.confirmPassword = 'Les mots de passe ne correspondent pas';
    }
    if (Object.keys(err).length > 0) return { err, data: null };
    const data: RegistrationData = {
        email, lastname: lastname, phoneNumber: phoneNumber, firstname: firstname, doctorId: doctorId, password, oldPassword,
    };
    return { err: null, data };
}

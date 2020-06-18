import React, { useState, useEffect } from 'react';
import { DialogTitle } from '@material-ui/core';
import moment from 'moment';
import { ThunkDispatch } from 'redux-thunk';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import * as api from '#api';
import RendezVousForm from '../../share/RendezVousForm';
import * as actionsAlerte from '#actions/alerte';
import { RaisonDialog } from '#share';
import { validateRdv, formatServError } from '#helpers';
import {
    ValidatedRdvData, Type, RdvData, Mode, ErrorRdv,
} from '#types';
import { AppActions } from '#components/store/types/actions';


const EditRdv: React.FC<Props> = ({
    initValues: {
        date, heureDebut, heureFin, commentaire, confirme,
    }, rdvId, closeModal, newRdvMinusOne, updateEvent,
}) => {
    const [values, setValues] = useState<RdvData>({
        date: moment(date).format('YYYY-MM-DD'),
        heureDebut,
        heureFin,
        commentaire,
        confirme,
        raison: '',
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<ErrorRdv>({});
    const [showRaisonDialog, setRaisonDialog] = useState(false);
    const [alertMail, setAlertMail] = useState(false);

    /**
     * Alerte d'envoie d'un mail si la date ou l'heure de début du rendez-vous a changé
     * d'un rendez-vous déjà confirmé
     * @param  {} e
     */
    useEffect(() => {
        if (!confirme) return; // ne concerne que les rendze-vous déjà confirmé
        // met sous format pour pouvoir comparé avec date
        const dateDebutInit = moment(date).format('YYYY-MM-DD');
        if (dateDebutInit !== values.date || heureDebut !== values.heureDebut) {
            setAlertMail(true);
        } else if (alertMail) setAlertMail(false);
    }, [values.date, values.heureDebut, alertMail, date, confirme, heureDebut]);

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée, et met à jour
     * l'icone du menu, ou en cas d'erreur, les affiches à l'utilisateur
     * @param  {} data: data à envoyer à la Base de donnée
     */
    async function modifRdv(data: ValidatedRdvData) {
        setLoading(true);
        try {
            const updatedRdv = await api.updateRdv(rdvId, data);
            updateEvent(updatedRdv, Type.rdv);
            // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été confirmé
            const today = new Date();
            if (data.debut >= today && !confirme && data.confirme === true) newRdvMinusOne();
            closeModal();
        } catch (err) {
            setErrors(formatServError(err));
            setLoading(false);
            setRaisonDialog(false);
        }
    }

    /**
     * Gére l'envoie du formulaire, émet une erreur si le début est avant la fin
     * ou créer les datas à envoyer à la Base de donnée
     */
    function handleSubmit(e:
        React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement, MouseEvent>) {
        e.preventDefault();
        const { err, data } = validateRdv({ mode: Mode.edit })(values);
        if (err) setErrors(err);
        else if (data) {
            if (confirme && alertMail && !showRaisonDialog) setRaisonDialog(true);
            else modifRdv(data);
        }
    }

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    /**
     * Change le state du checkbox "confirmer" et indique qu'un mail sera envoyé
     * @param  {} e
     */
    function handleSwitch(e: React.ChangeEvent<HTMLInputElement>) {
        setValues({ ...values, [e.target.name]: e.target.checked });
        setAlertMail(e.target.checked);
    }

    return (
        <>
            <RaisonDialog
                raison={values.raison!}
                show={showRaisonDialog}
                title="Vous avez changé la date du rendez-vous, veuillez indiquer une raison pour le patient (Optionnel)"
                buttonText="Modifier"
                buttonType="normal"
                tooltip="Un email sera envoyé au patient"
                handleConfirm={handleSubmit}
                handleClose={() => setRaisonDialog(false)}
                handleInputChange={handleInputChange}
            />
            <DialogTitle>
                Modifier le rendez-vous
            </DialogTitle>
            <RendezVousForm
                buttonText="Enregistrer"
                showSwitch={!confirme}
                handleSubmit={handleSubmit}
                handleSwitch={handleSwitch}
                handleInputChange={handleInputChange}
                values={values}
                errors={errors}
                loading={loading}
                alertMail={alertMail}
            />
        </>
    );
};

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    newRdvMinusOne: bindActionCreators(actionsAlerte.newRdvMinusOne, dispatch),
});

interface Props {
    newRdvMinusOne: () => void,
    updateEvent: (data: ValidatedRdvData, type: Type) => void,
    closeModal: () => void,
    initValues: RdvData,
    rdvId: number,
}

export default connect(null, mapDispatchToProps)(EditRdv);

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { DialogTitle } from '@material-ui/core';
import moment from 'moment';
import { connect } from 'react-redux';
import * as api from '#api';
import RendezVousForm from '../../share/RendezVousForm';
import * as actionsAlerte from '#actions/alerte';
import { RaisonDialog } from '#components/share';
import { validateRdv, formatServError } from '#helper';


function EditRdv({
    initValues: {
        debut, heureDebut, heureFin, commentaire, confirme, id,
    }, closeModal, newRdvMinusOne, updateEvent,
}) {
    const [values, setValues] = useState({
        dateDebut: moment(debut).format('YYYY-MM-DD'),
        heureDebut,
        heureFin,
        commentaire,
        confirme,
        raison: '',
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [showRaisonDialog, setRaisonDialog] = useState(false);
    const [alertMail, setAlertMail] = useState(false);

    /**
     * Alerte d'envoie d'un mail si la date ou l'heure de début du rendez-vous a changé
     * d'un rendez-vous déjà confirmé
     * @param  {} e
     */
    useEffect(() => {
        if (!confirme) return; // ne concerne que les rendze-vous déjà confirmé
        // met sous format pour pouvoir comparé avec dateDebut
        const dateDebutInit = moment(debut).format('YYYY-MM-DD');
        if (dateDebutInit !== values.dateDebut || heureDebut !== values.heureDebut) {
            setAlertMail(true);
        } else if (alertMail) setAlertMail(false);
    }, [values.dateDebut, values.heureDebut, alertMail, debut, confirme, heureDebut]);

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée, et met à jour
     * l'icone du menu, ou en cas d'erreur, les affiches à l'utilisateur
     * @param  {} data: data à envoyer à la Base de donnée
     */
    function modifRdv(data) {
        setLoading(true);
        api.updateRdv(id, data)
            .then((response) => {
                const updatedRdv = response.data;
                updateEvent(updatedRdv, 'rdv');
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été confirmé
                const today = new Date();
                if (data.debut >= today && !confirme && data.confirme === true) {
                    newRdvMinusOne();
                }
                closeModal();
            }).catch((err) => {
                setErrors(formatServError(err));
                setLoading(false);
                setRaisonDialog(false);
            });
    }

    /**
     * Gére l'envoie du formulaire, émet une erreur si le début est avant la fin
     * ou créer les datas à envoyer à la Base de donnée
     */
    function handleSubmit(e) {
        e.preventDefault();
        const { err, data } = validateRdv(values);
        if (err) setErrors(err);
        else if (data) {
            if (confirme && alertMail && !showRaisonDialog) setRaisonDialog(true);
            else modifRdv(data);
        }
    }

    function handleInputChange(e) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    /**
     * Change le state du checkbox "confirmer" et indique qu'un mail sera envoyé
     * @param  {} e
     */
    function handleSwitch(e) {
        setValues({ ...values, [e.target.name]: e.target.checked });
        setAlertMail(e.target.checked);
    }

    return (
        <>
            <RaisonDialog
                raison={values.raison}
                show={showRaisonDialog}
                title="Vous avez changé la date du rendez-vous, veuillez indiquer une raison pour le patient (Optionnel)"
                buttonText="Modifier"
                buttonType="normal"
                tooltip="Un email sera envoyé au patient"
                handleConfirme={handleSubmit}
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
}

const mapDispatchToProps = (dispatch) => ({
    newRdvMinusOne: () => dispatch(actionsAlerte.newRdvMinusOne()),
});

EditRdv.propTypes = {
    newRdvMinusOne: PropTypes.func.isRequired,
    updateEvent: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    initValues: PropTypes.objectOf(PropTypes.any).isRequired,
};

export default connect(null, mapDispatchToProps)(EditRdv);

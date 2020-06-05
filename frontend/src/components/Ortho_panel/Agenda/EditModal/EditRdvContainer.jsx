import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import moment from 'moment';
import { EditRdv, RdvDetail } from './Rdv';
import * as api from '#api';
import * as actionsAlerte from '#actions/alerte';
import { formatServError } from '#helper';


function EditRdvContainer({
    closeModal, deleteEvent, newRdvMinusOne, newRdvPlusOne, newEvent, updateEvent,
    rdvData,
}) {
    const values = {
        debut: rdvData.start,
        fin: rdvData.end,
        id: rdvData.id.split('-')[0],
        patient: rdvData.title, // le title c'est le prénom et nom du patient pour un rdv
        commentaire: rdvData.extendedProps.commentaire,
        confirme: rdvData.extendedProps.confirme,
        pris_par: rdvData.extendedProps.pris_par,
        heureDebut: moment(rdvData.start).format('HH:mm'),
        heureFin: moment(rdvData.end).format('HH:mm'),
    };
    const [modal, setModal] = useState('detail');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    function renewRdv() {
        api.renewRdv(values.id)
            .then((response) => {
                const newRdv = response.data;
                newEvent(newRdv, 'rdv');
                newRdvPlusOne();
                closeModal();
            }).catch((err) => {
                setErrors(formatServError(err));
            });
    }

    /**
     * Supprime le rendez-vous
     */
    function handleDelete(raison = '') {
        setLoading(true);
        api.deleteRdv(values.id, raison)
            .then(() => {
                deleteEvent({ id: values.id }, 'rdv');
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été supprimé
                const today = new Date();
                if (new Date(values.debut) >= today && values.confirme === false) {
                    newRdvMinusOne();
                }
                closeModal();
            })
            .catch((err) => {
                setErrors(formatServError(err));
            });
    }

    return (
        <>
            {{
                edit: (
                    <EditRdv
                        updateEvent={updateEvent}
                        closeModal={closeModal}
                        initValues={values}
                    />
                ),
                detail: (
                    <RdvDetail
                        handleDelete={handleDelete}
                        handleModif={() => setModal('edit')}
                        handleExtraButton={renewRdv}
                        errors={errors}
                        loading={loading}
                        values={values}
                    />
                ),
            }[modal]}
        </>
    );
}

const mapDispatchToProps = (dispatch) => ({
    newRdvMinusOne: () => dispatch(actionsAlerte.newRdvMinusOne()),
    newRdvPlusOne: () => dispatch(actionsAlerte.newRdvPlusOne()),
});

EditRdvContainer.propTypes = {
    rdvData: PropTypes.objectOf(PropTypes.object).isRequired,
    newRdvMinusOne: PropTypes.func.isRequired,
    newRdvPlusOne: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    updateEvent: PropTypes.func.isRequired,
    deleteEvent: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
};


export default connect(null, mapDispatchToProps)(EditRdvContainer);

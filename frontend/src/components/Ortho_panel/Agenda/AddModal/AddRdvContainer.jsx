import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import * as api from '#api';
import * as actionsAlerte from '#actions/alerte';
import RendezVousForm from '../share/RendezVousForm';
import { validateRdv, useFormValidation } from '#helper';


function AddRdvContainer({
    dateDebut, heureDebut, heureFin, newEvent, closeModal, newRdvPlusOne,
}) {
    const [errors, setErrors] = useState({});
    const [listPatient, setListPatient] = useState([]);
    const {
        handleSubmit, handleInputChange, handleSwitch, values, loading,
    } = useFormValidation({
        dateDebut,
        heureDebut,
        heureFin,
        patient: '',
        commentaire: '',
        confirme: true,
    }, setErrors, validateRdv, async (data) => {
        const newRdv = await api.createRdv(data).then((res) => res.data);
        newEvent(newRdv, 'rdv');
        const today = new Date();
        if (data.debut >= today && data.confirme === false) {
            newRdvPlusOne();
        }
        closeModal();
    });

    useEffect(() => {
        api.getPatientsActive()
            .then((res) => {
                setListPatient(res.data);
            });
    }, []);

    return (
        <RendezVousForm
            buttonText="Ajouter"
            handleSubmit={handleSubmit}
            handleSwitch={handleSwitch}
            handleInputChange={handleInputChange}
            listPatient={listPatient}
            errors={errors}
            loading={loading}
            alertMail={values.confirme}
            values={values}
        />
    );
}

const mapDispatchToProps = (dispatch) => ({
    newRdvPlusOne: () => dispatch(actionsAlerte.newRdvPlusOne()),
});

AddRdvContainer.propTypes = {
    newRdvPlusOne: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    dateDebut: PropTypes.string.isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};

export default connect(null, mapDispatchToProps)(AddRdvContainer);

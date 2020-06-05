import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import * as api from '#api';
import * as actionsAlerte from '#actions/alerte';
import RendezVousForm from '../share/RendezVousForm';
import { validateRdv, formatServError } from '#helper';


function AddRdvContainer({
    dateDebut, heureDebut, heureFin, newEvent, closeModal, newRdvPlusOne,
}) {
    const [values, setValues] = useState({
        dateDebut,
        heureDebut,
        heureFin,
        patient: '',
        commentaire: '',
        listPatient: [],
        confirme: true,
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.getPatientsActive()
            .then((res) => {
                setValues((prevValues) => ({ ...prevValues, listPatient: res.data }));
            });
    }, []);

    function handleInputChange(e) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    /**
     * Change le state confirme via le switch
     */
    function handleSwitch(e) {
        setValues({ ...values, [e.target.name]: e.target.checked });
    }


    /**
     * Créer un rendez-vous dans la Base de donnée
     * @param  {} data: data a envoyer à la Base de donnée
     */
    function createRdv(data) {
        setLoading(true);
        api.createRdv(data)
            .then((response) => {
                const newRdv = response.data;
                newEvent(newRdv, 'rdv');
                closeModal();
                const today = new Date();
                if (data.debut >= today && data.confirme === false) {
                    newRdvPlusOne();
                }
            }).catch((err) => {
                setErrors(formatServError(err));
                setLoading(false);
            });
    }
    /**
     * Gére le formulaire, envoie une erreur en cas de début avant
     * fin ou de non selection de patient * ou parse les datas à envoyer à la Base de donnée
     */
    function handleSubmit(e) {
        e.preventDefault();
        const { err, data } = validateRdv(values);
        if (err) setErrors(err);
        else createRdv(data);
    }


    return (
        <RendezVousForm
            buttonText="Ajouter"
            handleSubmit={handleSubmit}
            handleSwitch={handleSwitch}
            handleInputChange={handleInputChange}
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

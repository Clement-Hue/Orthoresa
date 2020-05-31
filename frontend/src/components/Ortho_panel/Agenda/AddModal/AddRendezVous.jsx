import React, { Component } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import { connect } from 'react-redux';
import axiosAuth from '#components/Axios';
import * as actionsAlerte from '#actions/alerte';
import RendezVousForm from '../share/RendezVousForm';

class AddRendezVous extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: props.dateDebut,
            heureDebut: props.heureDebut,
            heureFin: props.heureFin,
            patient: '',
            commentaire: '',
            listPatient: [],
            confirme: true,
            errors: [],
            errorIndicator: {},
            loading: false,
        };
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    componentDidMount() {
        this.getListPatient();
    }

    /**
     * Charge les patients que l'ortho possède
     */
    getListPatient() {
        axiosAuth.get('/ortho/patient/active/')
            .then((response) => {
                this.setState({
                    listPatient: response.data,
                });
            }).catch((error) => {
                console.log('error', error);
            });
    }


    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
        });
    };

    /**
     * Enregistre le rendez-vous lorsqu'on appuie sur Entré
     */
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleSubmit();
        }
    };


    /**
     * Change le state confirme via le switch
     */
    handleSwitch = (e) => {
        this.setState({
            [e.target.name]: e.target.checked,
        });
    };

    /**
     * Gére le formulaire, envoie une erreur en cas de début avant
     * fin ou de non selection de patient * ou parse les datas à envoyer à la Base de donnée
     */
    handleSubmit() {
        const {
            dateDebut, heureDebut, heureFin, patient, commentaire, confirme,
        } = this.state;
        const errors = [];
        const errorIndicator = {};
        const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
        const endDateTime = moment(`${dateDebut} ${heureFin}`).toDate();
        if (!patient) {
            errors.push('Veuillez choisir un patient');
            errorIndicator.patient = true;
        }
        if (startDateTime >= endDateTime) {
            errors.push('Veuillez saisir des heures correctes');
            errorIndicator.date = true;
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = {
                debut: startDateTime,
                fin: endDateTime,
                patient,
                commentaire,
                confirme,
            };
            this.createRdv(data);
        }
    }

    /**
     * Créer un rendez-vous dans la Base de donnée
     * @param  {} data: data a envoyer à la Base de donnée
     */
    createRdv(data) {
        const { newEvent, closeModal, newRdvPlusOne } = this.props;
        this.setState({ loading: true });
        axiosAuth.post('/ortho/rendez_vous/create/', data)
            .then((response) => {
                const newRdv = response.data;
                newEvent(newRdv, 'rdv');
                closeModal();
                const today = new Date();
                if (data.debut >= today && data.confirme === false) {
                    newRdvPlusOne();
                }
            }).catch((error) => {
                const errors = [];
                const errorIndicator = {};
                const listErrors = error.response.data.errors;
                listErrors.forEach((err) => {
                    errors.push(err.message);
                    errorIndicator[err.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                    loading: false,
                });
            });
    }


    render() {
        const {
            commentaire, confirme, errors, loading,
            dateDebut, heureDebut, heureFin, listPatient, patient, errorIndicator,
        } = this.state;
        return (
            <RendezVousForm
                type="add"
                handleSubmit={this.handleSubmit}
                handleSwitch={this.handleSwitch}
                handleKeyPress={this.handleKeyPress}
                handleInputChange={this.handleInputChange}
                errorIndicator={errorIndicator}
                errors={errors}
                listPatient={listPatient}
                confirme={confirme}
                loading={loading}
                patient={patient}
                heureDebut={heureDebut}
                heureFin={heureFin}
                dateDebut={dateDebut}
                commentaire={commentaire}
                alertMail={confirme}
            />
        );
    }
}

const mapDispatchToProps = (dispatch) => ({
    newRdvPlusOne: () => dispatch(actionsAlerte.newRdvPlusOne()),
});

AddRendezVous.propTypes = {
    newRdvPlusOne: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    dateDebut: PropTypes.string.isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};

export default connect(null, mapDispatchToProps)(AddRendezVous);

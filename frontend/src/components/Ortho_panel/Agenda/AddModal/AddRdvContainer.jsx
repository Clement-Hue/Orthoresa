import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import axiosAuth from '#components/Axios';
import * as actionsAlerte from '#actions/alerte';
import RendezVousForm from '../share/RendezVousForm';
import { rdvValidator, handleError } from '#components/share/helper';

class AddRdvContainer extends Component {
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
            errorIndicator: {},
            errors: [],
            loading: false,
        };
        this.handleSubmit = this.handleSubmit.bind(this);
        this.createRdv = this.createRdv.bind(this);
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
                console.log('error', error.response);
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
        rdvValidator(this.state, (validateData) => {
            this.createRdv(validateData);
        }, (err) => {
            const { errors, errorIndicator } = err;
            this.setState({ errors, errorIndicator });
        });
    }

    /**
     * Créer un rendez-vous dans la Base de donnée
     * @param  {} data: data a envoyer à la Base de donnée
     */
    createRdv(data) {
        const {
            newEvent, closeModal, newRdvPlusOne,
        } = this.props;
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
                const { errors, errorIndicator } = handleError(error);
                this.setState({ errors, errorIndicator, loading: false });
            });
    }


    render() {
        const {
            commentaire, confirme, dateDebut, heureDebut, heureFin, listPatient, patient,
            errorIndicator, errors, loading,
        } = this.state;
        return (
            <RendezVousForm
                buttonText="Ajouter"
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

AddRdvContainer.propTypes = {
    newRdvPlusOne: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    dateDebut: PropTypes.string.isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};


export default connect(null, mapDispatchToProps)(AddRdvContainer);

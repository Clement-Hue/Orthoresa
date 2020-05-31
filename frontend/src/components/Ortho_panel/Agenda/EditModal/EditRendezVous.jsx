import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { DialogTitle } from '@material-ui/core';
import moment from 'moment';
import { connect } from 'react-redux';
import axiosAuth from '#components/Axios';
import RendezVousForm from '../share/RendezVousForm';
import * as actionsAlerte from '#actions/alerte';


class EditRendezVous extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: moment(props.rdv.debut).format('YYYY-MM-DD'),
            heureDebut: props.heures.debut,
            heureFin: props.heures.fin,
            commentaire: props.rdv.commentaire,
            confirme: props.rdv.confirme,
            errors: [],
            errorIndicator: {},
            alertMail: false,
            loading: false,
        };
    }

    /**
     * Gére l'envoie du formulaire, émet une erreur si le début est avant la fin
     * ou créer les datas à envoyer à la Base de donnée
     */
    handleSubmit = () => {
        const {
            dateDebut, heureDebut, heureFin, commentaire, confirme,
        } = this.state;
        const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
        const endDateTime = moment(`${dateDebut} ${heureFin}`).toDate();
        const errors = [];
        const errorIndicator = {};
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
                commentaire,
                confirme,
            };
            this.modifRdv(data);
        }
    };


    /**
     * Met à jour les states du formulaire en cas d'event onChange
     * Alerte d'envoie d'un mail si la date ou l'heure de début du rendez-vous a changé
     * d'un rendez-vous déjà confirmé
     * @param  {} e
     */
    handleInputChange = (e) => {
        const { confirme, alertMail } = this.state;
        const { rdv, heures } = this.props;
        // met sous format pour pouvoir comparé avec dateDebut
        const rdvDebut = moment(rdv.debut).format('YYYY-MM-DD');
        this.setState({
            [e.target.name]: e.target.value,
        }, () => {
            const { dateDebut, heureDebut } = this.state;
            if (confirme === true && (rdvDebut !== dateDebut || heures.debut !== heureDebut)) {
                this.setState({ alertMail: true });
            } else if (alertMail === true) {
                this.setState({ alertMail: false });
            }
        });
    };

    /**
     * Change le state du checkbox "confirmer" et indique qu'un mail sera envoyé
     * @param  {} e
     */
    handleSwitch = (e) => {
        this.setState({
            [e.target.name]: e.target.checked,
            alertMail: e.target.checked,
        });
    };

    /**
     * Enregistre les modifications lorsqu'on appuie sur Entré
     */
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleSubmit();
        }
    };

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée, et met à jour
     * l'icone du menu, ou en cas d'erreur, les affiches à l'utilisateur
     * @param  {} data: data à envoyer à la Base de donnée
     */
    modifRdv(data) {
        const {
            updateEvent, closeModal, newRdvMinusOne, rdv,
        } = this.props;
        this.setState({ loading: true });
        axiosAuth.put(`/ortho/rendez_vous/${rdv.id}/update/`, data)
            .then((response) => {
                const updatedRdv = response.data;
                updateEvent(updatedRdv, 'rdv');
                closeModal();
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été confirmé
                const today = new Date();
                if (data.debut >= today && rdv.confirme === false && data.confirme === true) {
                    newRdvMinusOne();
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
            dateDebut, heureDebut, heureFin, commentaire, confirme,
            errors, errorIndicator, loading, alertMail,
        } = this.state;
        const { rdv } = this.props;
        return (
            <>
                <DialogTitle>
                    Modifier le rendez-vous
                </DialogTitle>
                <RendezVousForm
                    type="edit"
                    showSwitch={!rdv.confirme}
                    handleSubmit={this.handleSubmit}
                    handleSwitch={this.handleSwitch}
                    handleKeyPress={this.handleKeyPress}
                    handleInputChange={this.handleInputChange}
                    errorIndicator={errorIndicator}
                    errors={errors}
                    confirme={confirme}
                    loading={loading}
                    heureDebut={heureDebut}
                    heureFin={heureFin}
                    dateDebut={dateDebut}
                    commentaire={commentaire}
                    alertMail={alertMail}
                />
            </>
        );
    }
}

const mapDispatchToProps = (dispatch) => ({
    newRdvMinusOne: () => dispatch(actionsAlerte.newRdvMinusOne()),
});


EditRendezVous.propTypes = {
    newRdvMinusOne: PropTypes.func.isRequired,
    updateEvent: PropTypes.func.isRequired,
    rdv: PropTypes.shape({
        debut: PropTypes.instanceOf(Date),
        fin: PropTypes.instanceOf(Date),
        id: PropTypes.string,
        patient: PropTypes.string,
        commentaire: PropTypes.string,
        confirme: PropTypes.bool,
        pris_par: PropTypes.string,
    }).isRequired,
    closeModal: PropTypes.func.isRequired,
    heures: PropTypes.objectOf(PropTypes.string).isRequired,
};

export default connect(null, mapDispatchToProps)(EditRendezVous);

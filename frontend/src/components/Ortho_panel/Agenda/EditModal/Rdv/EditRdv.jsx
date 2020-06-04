import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { DialogTitle } from '@material-ui/core';
import moment from 'moment';
import { connect } from 'react-redux';
import * as api from '#api';
import RendezVousForm from '../../share/RendezVousForm';
import * as actionsAlerte from '#actions/alerte';
import { RaisonDialog } from '#components/share';
import { rdvValidator, handleError } from '#components/share/helper';


class EditRdv extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: moment(props.date).format('YYYY-MM-DD'),
            heureDebut: props.heureDebut,
            heureFin: props.heureFin,
            commentaire: props.rdv.commentaire,
            confirme: props.rdv.confirme,
            raison: '',
            alertMail: false,
            errors: [],
            errorIndicator: {},
            loading: false,
            showRaisonDialog: false,
        };
        this.closeRaisonDialog = this.closeRaisonDialog.bind(this);
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }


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
     * Ferme le raison dialogue, si l'ortho clique sur annuler
     */
    closeRaisonDialog() {
        this.setState({ showRaisonDialog: false, raison: '' });
    }

    /**
     * Gére l'envoie du formulaire, émet une erreur si le début est avant la fin
     * ou créer les datas à envoyer à la Base de donnée
     */
    handleSubmit() {
        const { rdv } = this.props;
        const { alertMail, showRaisonDialog } = this.state;
        rdvValidator(this.state, (validateData) => {
            if (alertMail && rdv.confirme && !showRaisonDialog) {
                this.setState({ showRaisonDialog: true });
            } else this.modifRdv(validateData);
        }, (err) => {
            const { errors, errorIndicator } = err;
            this.setState({ errors, errorIndicator });
        });
    }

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
        api.updateRdv(rdv.id, data)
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
                const { errors, errorIndicator } = handleError(error);
                this.setState({
                    errors, errorIndicator, loading: false, showRaisonDialog: false,
                });
            });
    }

    /**
     * Met à jour les states du formulaire en cas d'event onChange
     * Alerte d'envoie d'un mail si la date ou l'heure de début du rendez-vous a changé
     * d'un rendez-vous déjà confirmé
     * @param  {} e
     */
    handleInputChange(e) {
        const { confirme, alertMail } = this.state;
        const { date } = this.props;
        // met sous format pour pouvoir comparé avec dateDebut
        const dateDebutInit = moment(date).format('YYYY-MM-DD');
        const heureDebutInit = moment(date).format('HH:mm');
        this.setState({
            [e.target.name]: e.target.value,
        }, () => {
            const { dateDebut, heureDebut } = this.state;
            if (confirme === true && (dateDebutInit !== dateDebut
                || heureDebutInit !== heureDebut)) {
                this.setState({ alertMail: true });
            } else if (alertMail === true) {
                this.setState({ alertMail: false });
            }
        });
    }

    render() {
        const {
            dateDebut, heureDebut, heureFin, commentaire, confirme, alertMail,
            errors, errorIndicator, loading, showRaisonDialog, raison,
        } = this.state;
        const { rdv } = this.props;
        return (
            <>
                <RaisonDialog
                    raison={raison}
                    show={showRaisonDialog}
                    title="Vous avez changé la date du rendez-vous, veuillez indiquer une raison pour le patient (Optionnel)"
                    buttonText="Modifier"
                    buttonType="normal"
                    tooltip="Un email sera envoyé au patient"
                    handleConfirme={this.handleSubmit}
                    handleClose={this.closeRaisonDialog}
                    handleInputChange={this.handleInputChange}
                />
                <DialogTitle>
                    Modifier le rendez-vous
                </DialogTitle>
                <RendezVousForm
                    buttonText="Enregistrer"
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


EditRdv.propTypes = {
    newRdvMinusOne: PropTypes.func.isRequired,
    updateEvent: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    rdv: PropTypes.shape({
        debut: PropTypes.instanceOf(Date),
        fin: PropTypes.instanceOf(Date),
        id: PropTypes.string,
        patient: PropTypes.string,
        commentaire: PropTypes.string,
        confirme: PropTypes.bool,
        pris_par: PropTypes.string,
    }).isRequired,
    date: PropTypes.instanceOf(Date).isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};

export default connect(null, mapDispatchToProps)(EditRdv);

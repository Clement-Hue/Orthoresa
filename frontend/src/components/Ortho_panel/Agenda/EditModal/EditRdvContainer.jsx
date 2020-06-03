import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { DialogTitle } from '@material-ui/core';
import { connect } from 'react-redux';
import moment from 'moment';
import axiosAuth from '#components/Axios';
import { EditRdv, RdvDetail } from './Rdv';
import { handleError } from '#components/share/helper';
import * as actionsAlerte from '#actions/alerte';

class EditRdvContainer extends Component {
    constructor(props) {
        super(props);
        const { rdvData } = this.props;
        this.state = {
            rdv: {
                debut: rdvData.start,
                fin: rdvData.end,
                id: rdvData.id.split('-')[0],
                patient: rdvData.title, // le title c'est le prénom et nom du patient pour un rdv
                commentaire: rdvData.extendedProps.commentaire,
                confirme: rdvData.extendedProps.confirme,
                pris_par: rdvData.extendedProps.pris_par,
            },
            heureDebut: moment(rdvData.start).format('HH:mm'),
            heureFin: moment(rdvData.end).format('HH:mm'),
            errors: [],
            modal: 'detail',
            loading: false,
        };
        this.handleDelete = this.handleDelete.bind(this);
        this.handleModif = this.handleModif.bind(this);
        this.duplicateRdv = this.duplicateRdv.bind(this);
    }

    /**
     * Lors du clic sur modifié, ouvre le modal pour modifié le rendez-vous
     */
    handleModif() { this.setState({ modal: 'edit' }); }

    duplicateRdv() {
        const {
            newEvent, closeModal, newRdvPlusOne,
        } = this.props;
        const { rdv } = this.state;
        axiosAuth.post(`/ortho/rendez_vous/${rdv.id}/duplicate/`)
            .then((response) => {
                const newRdv = response.data;
                newEvent(newRdv, 'rdv');
                closeModal();
                newRdvPlusOne();
            }).catch((error) => {
                const { errors } = handleError(error);
                this.setState({ errors });
            });
    }

    /**
     * Supprime le rendez-vous
     */
    handleDelete(raison = '') {
        const { rdv } = this.state;
        const { closeModal, deleteEvent, newRdvMinusOne } = this.props;
        this.setState({ loading: true });
        axiosAuth.delete(`/ortho/rendez_vous/${rdv.id}/supprime/`, { data: { raison } })
            .then(() => {
                deleteEvent({ id: rdv.id }, 'rdv');
                closeModal();
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été supprimé
                const today = new Date();
                if (new Date(rdv.debut) >= today && rdv.confirme === false) {
                    newRdvMinusOne();
                }
            })
            .catch((error) => {
                console.log(error.response);
                alert('Une erreur est survenue');
            });
    }


    render() {
        const {
            rdv, loading, modal, heureDebut, heureFin, errors,
        } = this.state;
        const { updateEvent, closeModal } = this.props;
        if (modal === 'edit') {
            return (
                <EditRdv
                    updateEvent={updateEvent}
                    closeModal={closeModal}
                    heureDebut={heureDebut}
                    heureFin={heureFin}
                    date={rdv.debut}
                    rdv={rdv}
                />
            );
        }
        if (modal === 'detail') {
            return (
                <>
                    <DialogTitle>
                        Information du rendez-vous
                    </DialogTitle>
                    <RdvDetail
                        handleDelete={this.handleDelete}
                        handleModif={this.handleModif}
                        handleExtraButton={this.duplicateRdv}
                        errors={errors}
                        commentaire={rdv.commentaire}
                        loading={loading}
                        nom={rdv.patient}
                        confirme={rdv.confirme}
                        prisPar={rdv.pris_par}
                        heureDebut={heureDebut}
                        heureFin={heureFin}
                        date={rdv.debut}
                    />
                </>
            );
        }
        return (<div> Erreur </div>);
    }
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

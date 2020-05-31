import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { DialogTitle } from '@material-ui/core';
import moment from 'moment';
import axiosAuth from '#components/Axios';
import AbsenceForm from '../share/AbsenceForm';


class ModifAbsModal extends Component {
    constructor(props) {
        super(props);
        const { absData } = this.props;
        this.state = {
            dateDebut: moment(absData.start).format('YYYY-MM-DD'),
            dateFin: moment(absData.end).format('YYYY-MM-DD'),
            heureDebut: moment(absData.start).format('HH:mm'),
            heureFin: moment(absData.end).format('HH:mm'),
            raison: absData.title, // le title c'est la raison pour une absence
            absId: absData.id.split('-')[0],
            errors: [],
            errorIndicator: {},
        };
    }


    /**
     * Gére le formulaire envoie une erreur en cas de début avant fin
     * ou créer les datas à envoyer à la Base de donnée
     */
    handleSubmit = () => {
        const {
            dateDebut, dateFin, heureDebut, heureFin, raison,
        } = this.state;
        const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
        const endDateTime = moment(`${dateFin} ${heureFin}`).toDate();
        const errors = [];
        const errorIndicator = {};
        if (startDateTime >= endDateTime) {
            errors.push('Veuillez saisir des dates correctes');
            errorIndicator.date = true;
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = { debut: startDateTime, fin: endDateTime, raison };
            this.modifAbs(data);
        }
    };

    /**
     * Supprime l'absence
     */
    handelDelete = () => {
        const { absId } = this.state;
        const { deleteEvent, closeModal } = this.props;
        axiosAuth.delete(`/ortho/absence/${absId}/supprime/`)
            .then(() => {
                deleteEvent({ id: absId }, 'abs');
                closeModal();
            });
    };


    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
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
     * Met à jour l'absence dans la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     */
    modifAbs(data) {
        const { updateEvent, closeModal } = this.props;
        const { absId } = this.state;
        axiosAuth.put(`/ortho/absence/${absId}/update/`, data)
            .then((response) => {
                const updatedAbs = response.data;
                updateEvent(updatedAbs, 'abs');
                closeModal();
            }).catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const listErrors = error.response.data.errors;
                listErrors.forEach((err) => {
                    errors.push(err.message);
                    errorIndicator[err.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                });
            });
    }


    render() {
        const {
            dateDebut, dateFin, heureDebut, heureFin, raison,
            errors, errorIndicator,
        } = this.state;
        return (
            <>
                <DialogTitle>
                    Modifier l'absence
                </DialogTitle>
                <AbsenceForm
                    type="edit"
                    dateDebut={dateDebut}
                    dateFin={dateFin}
                    heureFin={heureFin}
                    heureDebut={heureDebut}
                    errors={errors}
                    errorIndicator={errorIndicator}
                    raison={raison}
                    handleInputChange={this.handleInputChange}
                    handleKeyPress={this.handleKeyPress}
                    handleSubmit={this.handleSubmit}
                    handleDelete={this.handelDelete}
                />
            </>
        );
    }
}

ModifAbsModal.propTypes = {
    updateEvent: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    deleteEvent: PropTypes.func.isRequired,
    absData: PropTypes.shape({
        start: PropTypes.instanceOf(Date),
        end: PropTypes.instanceOf(Date),
        title: PropTypes.string,
        id: PropTypes.string,
    }).isRequired,
};

export default ModifAbsModal;

import React, { Component } from 'react';
import {
    Container,
} from '@material-ui/core';
import axiosAuth from '#components/Axios';
import ListRdv from './ListRdv';
import { ButtonNormal } from '#components/share/Buttons';
import { handleError } from '#components/share/helper';
import { DialogConfirm } from '#components/share';
import PrendreRdvContainer from './PrendreRdvContainer';


class ListeRdvPage extends Component {
    constructor() {
        super();
        this.state = {
            listRdv: [],
            openModal: false,
            showConfirme: false,
            rdvId: -1,
            errors: [],
        };
        this.cancelRdv = this.cancelRdv.bind(this);
        this.handleDeleteRdv = this.handleDeleteRdv.bind(this);
    }

    /**
     * Charge la liste des rendez-vous au chargment de la page
     */
    componentDidMount() {
        this.getListRdv();
    }

    /**
     * Liste des rendez-vous que le patient a déjà avec son orthophoniste dans les jours qui
     * viennent
     */
    getListRdv() {
        axiosAuth.get('/calendrier/rendez_vous/')
            .then((response) => {
                this.setState({
                    listRdv: response.data,
                });
            })
            .catch(() => {
                alert('Impossible de charger les rendez-vous');
            });
    }

    /**
     * Ajoute le nouveau rendez-vous juste pris à la liste
     * @param {object} newRdv: nouveau rendez-vous juste pris dans le modal
     */
    handleNewRdv = (newRdv) => {
        this.setState((state) => {
            const listRdv = [...state.listRdv, newRdv];
            return { listRdv };
        });
    };

    /**
     * Ouvre le modal de prise de rendez-vous
     */
    handleOpenModal = () => {
        this.setState({
            openModal: true,
        });
    };

    /**
     * Ferme le modal de pris de rendez-vous
     */
    handleCloseModal = () => {
        this.setState({
            openModal: false,
        });
    };


    /**
     * Ferme le dialog de confirmation de suppression
     */
    handleCloseConfirme = () => {
        this.setState({ showConfirme: false });
    };

    /**
     * Affiche le dialog de confirmation d'annulation de rendez-vous et met à jour le state
     * rdvId
     * @param {int} rdvId: id du rendez-vousà supprimé
     */
    handleDeleteRdv(rdvId) {
        this.setState({
            rdvId,
            errors: [],
            showConfirme: true,
        });
    }

    /**
     * Annule un rendez-vous, et réaffiche la liste des rendez-vous et horaire mis à jour
     * l'id du rendez-vous à supprimé est obtenue gràce au state rdvId
     */
    cancelRdv() {
        const { rdvId } = this.state;
        this.setState({ loading: true });
        axiosAuth.delete(`/calendrier/rendez_vous/${rdvId}/annulation/`)
            .then(() => {
                // Suppression du rendez-vous de la liste
                this.setState((state) => {
                    const index = state.listRdv.findIndex((rdv) => rdv.id === rdvId);
                    const listRdv = [...state.listRdv];
                    listRdv.splice(index, 1);
                    return {
                        listRdv,
                        loading: false,
                    };
                });
                this.handleCloseConfirme();
            })
            .catch((error) => {
                const { errors } = handleError(error);
                this.setState({ errors, loading: false });
            });
    }


    render() {
        const {
            openModal, listRdv, showConfirme, errors, loading,
        } = this.state;
        return (
            <>
                <DialogConfirm
                    show={showConfirme}
                    errors={errors}
                    loading={loading}
                    title="Êtes-vous sûr de vouloir annuler ce rendez-vous ?"
                    buttonText="Annuler le rendez-vous"
                    handleConfirme={this.cancelRdv}
                    handleClose={this.handleCloseConfirme}
                >
                    Ce rendez-vous sera définitivement annulé
                </DialogConfirm>
                <PrendreRdvContainer
                    show={openModal}
                    handleSubmit={this.handleNewRdv}
                    handleClose={this.handleCloseModal}
                />
                <Container maxWidth="sm">
                    <ListRdv
                        handleDeleteRdv={this.handleDeleteRdv}
                        listRdv={listRdv}
                    />
                    <ButtonNormal onClick={this.handleOpenModal}>
                        Prendre rendez-vous
                    </ButtonNormal>
                </Container>
            </>
        );
    }
}

export default ListeRdvPage;

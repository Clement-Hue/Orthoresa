import React, { Component } from 'react';
import {
    Container,
} from '@material-ui/core';
import axiosAuth from '#components/Axios';
import ListRdv from './ListRdv';
import { ButtonNormal } from '#components/share/Buttons';
import { handleError } from '#components/share/helper';
import { DialogConfirm, RaisonDialog } from '#components/share';
import PrendreRdvContainer from './PrendreRdvContainer';


class ListeRdvPage extends Component {
    constructor() {
        super();
        this.state = {
            listRdv: [],
            openModal: false,
            showConfirmeDialog: false,
            showRaisonDialog: false,
            rdvId: -1,
            errors: [],
            raison: '',
        };
        this.cancelRdv = this.cancelRdv.bind(this);
        this.handleDeleteRdv = this.handleDeleteRdv.bind(this);
        this.handleInputChange = this.handleInputChange.bind(this);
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
    closeDialog = () => {
        this.setState({ showConfirmeDialog: false, showRaisonDialog: false, raison: '' });
    };

    /**
     * Affiche le dialog de confirmation d'annulation de rendez-vous et met à jour le state
     * rdvId
     * @param {int} rdvId: id du rendez-vousà supprimé
     */
    handleDeleteRdv(rdvId, confirme) {
        this.setState({
            rdvId,
            errors: [],
            showConfirmeDialog: !confirme,
            showRaisonDialog: confirme,
        });
    }

    /**
     * Annule un rendez-vous, et réaffiche la liste des rendez-vous et horaire mis à jour
     * l'id du rendez-vous à supprimé est obtenue gràce au state rdvId
     */
    cancelRdv() {
        const { rdvId, raison } = this.state;
        this.setState({ loading: true });
        axiosAuth.delete(`/calendrier/rendez_vous/${rdvId}/annulation/`, { data: { raison } })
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
                this.closeDialog();
            })
            .catch((error) => {
                console.log(error.response);
                const { errors } = handleError(error);
                this.setState({ errors, loading: false });
            });
    }

    handleInputChange(e) {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
        });
    }


    render() {
        const {
            openModal, listRdv, showConfirmeDialog, errors, loading, raison,
            showRaisonDialog,
        } = this.state;
        return (
            <>
                <RaisonDialog
                    show={showRaisonDialog}
                    title="Veuillez indiquer une raison pour votre orthophoniste"
                    buttonText="Annuler le rendez-vous"
                    raison={raison}
                    errors={errors}
                    disabled={!raison}
                    handleConfirme={this.cancelRdv}
                    handleClose={this.closeDialog}
                    handleInputChange={this.handleInputChange}
                />
                <DialogConfirm
                    show={showConfirmeDialog}
                    loading={loading}
                    title="Êtes-vous sûr de vouloir annuler ce rendez-vous ?"
                    buttonText="Annuler le rendez-vous"
                    handleConfirme={this.cancelRdv}
                    handleClose={this.closeDialog}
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

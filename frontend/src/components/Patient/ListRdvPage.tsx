import React, { Component } from 'react';
import { Container } from '@material-ui/core';
import * as api from '#api';
import ListRdv from './ListRdv';
import { ConfirmDialog, RaisonDialog, ButtonNormal } from '#share';
import PrendreRdvContainer from './PrendreRdvContainer';
import { Reservation, ChangeEvent } from '#types';
import { formatServError } from '#helpers';

class ListeRdvPage extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            loading: false,
            listRdv: [],
            openModal: false,
            showConfirmeDialog: false,
            showRaisonDialog: false,
            rdvId: -1,
            errors: undefined,
            raison: '',
        };
        this.cancelRdv = this.cancelRdv.bind(this);
        this.handleDeleteRdv = this.handleDeleteRdv.bind(this);
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleNewRdv = this.handleNewRdv.bind(this);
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
    async getListRdv() {
        const listRdv = await api.getReservations();
        this.setState({ listRdv });
    }

    /**
     * Ouvre le modal de prise de rendez-vous
     */
    handleOpenModal = () => { this.setState({ openModal: true }); };

    /**
     * Ferme le modal de pris de rendez-vous
     */
    handleCloseModal = () => { this.setState({ openModal: false }); };

    /**
     * Ferme le dialog de confirmation de suppression
     */
    closeDialog = () => {
        this.setState({ showConfirmeDialog: false, showRaisonDialog: false, raison: '' });
    };

    /**
     * Ajoute le nouveau rendez-vous juste pris à la liste
     * @param {object} newRdv: nouveau rendez-vous juste pris dans le modal
     */
    handleNewRdv(newRdv: Reservation) {
        this.setState((state) => {
            const listRdv = [...state.listRdv, newRdv];
            return { listRdv };
        });
    }

    /**
     * Affiche le dialog de confirmation d'annulation de rendez-vous et met à jour le state
     * rdvId
     * @param {int} rdvId: id du rendez-vousà supprimé
     */
    handleDeleteRdv(rdvId: number, confirme: boolean) {
        this.setState({
            rdvId,
            errors: undefined,
            showConfirmeDialog: !confirme,
            showRaisonDialog: confirme,
        });
    }

    /**
     * Annule un rendez-vous, et réaffiche la liste des rendez-vous et horaire mis à jour
     * l'id du rendez-vous à supprimé est obtenue gràce au state rdvId
     */
    async cancelRdv() {
        const { rdvId, raison } = this.state;
        this.setState({ loading: true });
        try {
            await api.cancelReservation(rdvId, raison);
            // Suppression du rendez-vous de la liste
            this.setState((state) => {
                const index = state.listRdv.findIndex((rdv) => rdv.id === rdvId);
                const listRdv = [...state.listRdv];
                listRdv.splice(index, 1);
                return { listRdv, loading: false };
            });
            this.closeDialog();
        } catch (err) {
            this.setState({ errors: formatServError(err), loading: false });
        }
    }

    handleInputChange(e: ChangeEvent) {
        e.preventDefault();
        this.setState<any>({ [e.target.name]: e.target.value });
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
                    handleConfirm={this.cancelRdv}
                    handleClose={this.closeDialog}
                    handleInputChange={this.handleInputChange}
                />
                <ConfirmDialog
                    show={showConfirmeDialog}
                    loading={loading}
                    title="Êtes-vous sûr de vouloir annuler ce rendez-vous ?"
                    buttonText="Annuler le rendez-vous"
                    handleConfirm={this.cancelRdv}
                    handleClose={this.closeDialog}
                >
                    Ce rendez-vous sera définitivement annulé
                </ConfirmDialog>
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

interface State {
    listRdv: Reservation[],
    loading: boolean,
    openModal: boolean,
    showConfirmeDialog: boolean,
    showRaisonDialog: boolean,
    rdvId: number,
    errors?: { [key:string]: string | undefined},
    raison: string,
}

export default ListeRdvPage;

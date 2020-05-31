import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    AppBar,
    Button,
    CircularProgress,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Table,
    TableBody,
    TableContainer,
    TableHead,
    TableRow,
    TableCell,
    Toolbar,
    Typography,
} from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { Close } from '@material-ui/icons';
import moment from 'moment';
import PrendreRdvModal from './PrendreRdv.modal';
import axiosAuth from '#components/Axios';

const styles = () => ({
    button: {
        backgroundColor: '#cc7000',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#FF8C00',
        },
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
    paperDialog: {
        backgroundColor: '#fcf1e9',
    },
    tableRow: {
        '&:hover': {
            backgroundColor: '#f9e2d2',
        },
    },
    textConfirmed: {
        color: 'green',
    },
    textNotConfirmed: {
        color: '#e6b800',
    },
});

const OrthoresaTitle = withStyles({
    root: {
        fontFamily: 'Pacifico',
        flexGrow: 1,
        fontSize: 30,
    },
})(Typography);

const TopBar = withStyles((theme) => ({
    root: {
        position: 'relative',
        marginBottom: theme.spacing(4),
        backgroundColor: '#ff7f50',
    },
}))(AppBar);

class ListeRdvPage extends Component {
    constructor() {
        super();
        this.state = {
            listFuturRdv: [],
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
        this.getListFuturRdv();
    }

    /**
     * Liste des rendez-vous que le patient a déjà avec son orthophoniste dans les jours qui
     * viennent
     */
    getListFuturRdv() {
        axiosAuth.get('/calendrier/rendez_vous/')
            .then((response) => {
                this.setState({
                    listFuturRdv: response.data,
                });
            })
            .catch(() => {
                alert('Impossible de charger les rendez-vous');
            });
    }

    /**
     * Affiche le dialog de confirmation d'annulation de rendez-vous et met à jour le state
     * rdvId
     * @param {int} rdvId: id du rendez-vousà supprimé
     */
    handleDeleteRdv = (rdvId) => {
        this.setState({
            rdvId,
            errors: [],
            showConfirme: true,
        });
    };


    /**
     * Ajoute le nouveau rendez-vous juste pris à la liste
     * @param {object} newRdv: nouveau rendez-vous juste pris dans le modal
     */
    handleNewRdv = (newRdv) => {
        this.setState((state) => {
            const listFuturRdv = [...state.listFuturRdv, newRdv];
            return { listFuturRdv };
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
     * Dialog de confirmation d'annulation de rendez-vous
     */
    dialogConfirme = () => {
        const { showConfirme, errors, loading } = this.state;
        return (
            <Dialog
                open={showConfirme}
                onClose={this.handleCloseConfirme}
                aria-labelledby="alert-annule-rendez-vous"
                aria-describedby="alert-confirmation"
            >
                <DialogTitle id="alert-annule-rendez-vous">
                Êtes-vous sûr de vouloir annuler ce rendez-vous ?
                </DialogTitle>
                <DialogContent>
                    {errors.map((error) => (
                        <Alert severity="error" variant="filled" key={error}>{error}</Alert>
                    ))}
                    <DialogContentText hidden={errors.length > 0} id="alert-confirmation">
                        Ce rendez-vous sera définitivement annulé
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={this.handleCloseConfirme} color="primary">
                        Fermer
                    </Button>
                    {loading
                        ? (
                            <Button color="secondary" variant="contained" disabled>
                                <CircularProgress size={24} />
                            Annulation...
                            </Button>
                        )
                        : (
                            <Button
                                hidden={errors.length > 0}
                                onClick={this.cancelRdv}
                                color="secondary"
                                variant="contained"
                                autoFocus
                            >
                            Annuler le rendez-vous
                            </Button>
                        )}
                </DialogActions>
            </Dialog>
        );
    };


    /**
     * Liste des rendez-vous que le patient a dans les prochaines jours
     */
    listeRdvEnCour = () => {
        const { listFuturRdv } = this.state;
        const { classes } = this.props;
        return (
            <TableContainer>
                <Table size="small" aria-label="table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Rendez-vous</TableCell>
                            <TableCell>Statut</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {listFuturRdv.map((rdv) => (
                            <TableRow className={classes.tableRow} key={rdv.id}>
                                <TableCell>
                                    {moment(rdv.debut).format('dddd DD MMMM à HH:mm')}
                                </TableCell>
                                <TableCell>
                                    {rdv.confirme
                                        ? (
                                            <Typography className={classes.textConfirmed}>
                                                Confirmé
                                            </Typography>
                                        )
                                        : (
                                            <Typography className={classes.textNotConfirmed}>
                                                Non confirmé
                                            </Typography>
                                        ) }
                                </TableCell>
                                <TableCell>
                                    <Button
                                        color="secondary"
                                        value={rdv.id}
                                        variant="contained"
                                        onClick={this.handleDeleteRdv(rdv.id)}
                                    >
                                        Annuler
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        );
    };


    /**
     * Ferme le dialog de confirmation de suppression
     */
    handleCloseConfirme = () => {
        this.setState({ showConfirme: false });
    };

    /**
     * Annule un rendez-vous, et réaffiche la liste des rendez-vous et horaire mis à jour
     * l'id du rendez-vous à supprimé est obtenue gràce au state rdvId
     */
    cancelRdv() {
        const { rdvId, listFuturRdv } = this.state;
        this.setState({ loading: true });
        axiosAuth.delete(`/calendrier/rendez_vous/${rdvId}/annulation/`)
            .then(() => {
                // Suppression du rendez-vous de la liste
                const index = listFuturRdv.findIndex((rdv) => rdv.id === rdvId);
                listFuturRdv.splice(index, 1);
                this.setState({
                    listFuturRdv,
                    loading: false,
                });
                this.handleCloseConfirme();
            })
            .catch((error) => {
                const errors = [];
                const listErrors = error.response.data.errors;
                listErrors.forEach((err) => {
                    errors.push(err.message);
                });
                this.setState({
                    errors,
                    loading: false,
                });
            });
    }


    render() {
        const { classes } = this.props;
        const { openModal } = this.state;
        return (
            <>
                <this.dialogConfirme />
                <Dialog
                    fullScreen
                    open={openModal}
                    onClose={this.handleCloseModal}
                    PaperProps={{
                        className: classes.paperDialog,
                    }}
                >
                    <TopBar position="static" elevation={0} className={classes.appBar}>
                        <Toolbar>
                            <OrthoresaTitle noWrap>
                                Orthoresa
                            </OrthoresaTitle>
                            <Button onClick={this.handleCloseModal} startIcon={<Close />}>
                                Annuler
                            </Button>
                        </Toolbar>
                    </TopBar>

                    <PrendreRdvModal
                        newRdv={this.handleNewRdv}
                        handleClose={this.handleCloseModal}
                    />
                </Dialog>

                <Container maxWidth="sm">
                    <Typography style={{ marginBottom: 10 }} variant="h5">
                        Mes rendez-vous
                    </Typography>
                    <this.listeRdvEnCour />
                    <Button variant="contained" className={classes.button} onClick={this.handleOpenModal}>
                        Prendre rendez-vous
                    </Button>
                </Container>
            </>
        );
    }
}
ListeRdvPage.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
};

export default withStyles(styles)(ListeRdvPage);

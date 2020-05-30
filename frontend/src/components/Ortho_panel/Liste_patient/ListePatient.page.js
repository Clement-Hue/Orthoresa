import React, { Component } from 'react';
import {
    Button,
    CircularProgress,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Slider,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';
import { withStyles } from '@material-ui/core/styles';
import { connect } from 'react-redux';
import moment from 'moment';
import durationFormat from 'moment-duration-format';
import axiosAuth from '#components/Axios';
import { AjoutPatientModal } from '.';
import * as actions_alerte from '#actions/alerte';

durationFormat(moment);


const styles = (theme) => ({
    activeButton: {
        color: '#006600',
    },
    rowTitle: {
        backgroundColor: '#e99b63',
    },
    buttonDelete: {
        borderRadius: '20px',
    },
    tableRow: {
        '&:nth-of-type(odd)': {
            backgroundColor: '#f9e2d2',
        },
        '&:hover': {
            backgroundColor: '#f2c6a6',
        },
    },
    tableNonActive: {
        marginTop: 10,
        marginBottom: 10,
    },
    slider: {
        minWidth: 150,
        color: '#a95747',
    },
});

const TitleCell = withStyles((theme) => ({
    root: {
        fontWeight: 'bold',
    },
}))(TableCell);

const StyledTableCell = withStyles({
    root: {},
})(TableCell);


class listePatientPage extends Component {
    constructor() {
        super();
        this.state = {
            liste_patient: [],
            activatedPatient_id: -1,
            loading: false,
            successChange: false,
            showConfirme: false,
            refused: false,
            patient_id: -1,
            errors: [],
        };
    }

    /**
     * Met à jour la page en tant réel via les messages du socket
     * @param {object} socket_message
     */
    socket_listener(socket_message) {
        const { event } = socket_message;
        if (event === 'NEW_PATIENT') {
            this.ajout_patient(socket_message.patient);
        }
    }


    /**
     * Liste de tous les patient (actif ou non) que possède l'orthophoniste
     */
    load_patient() {
        axiosAuth.get('/ortho/patient/')
            .then((response) => {
                this.setState({
                    liste_patient: response.data,
                });
            });
    }

    /**
     * Active le patient lorsqu'on a cliqué sur le bouton activé et met à jour la liste des
     * patient affiché, émet l'action nonActive_patient_diminish pour mettre à jour l'icone "Nouveau"
     * à côté de l'onglet "liste des patients"
     * @param {int} patient_id: id du patient à activer
     */
    activate_patient(patient_id) {
        this.setState({
            activatedPatient_id: patient_id,
            loading: true,
        });
        axiosAuth.put(`/ortho/patient/${patient_id}/activation/`)
            .then((response) => {
                const index = this.state.liste_patient.findIndex((patient) => patient.id === patient_id);
                const liste_patient = [...this.state.liste_patient];
                liste_patient[index].is_active = true;
                this.setState({
                    liste_patient,
                });
                // Met à jour l'indicateur dans le menu
                this.props.newPatient_minus_one();
            })
            .catch((error) => {
                this.setState({
                    loading: false,
                });
                alert("Impossible d'activer ce patient");
            });
    }

    /**
     * Supprime un patient lorsqu'on a cliqué sur supprimé, et met à jour la liste des patient
     * affiché.
     * Demande à l'orthophoniste confirmation avant suppresion
     * @param {int} patient_id: id du patient à supprimé
     * @param {bool} refused: permet de savoir si le patient a été supprimé ou refusé
     */
    supprime_patient() {
        const { patient_id, refused } = this.state;
        this.handleCloseConfirme();
        axiosAuth.delete(`/ortho/patient/${patient_id}/supprime/`)
            .then((response) => {
                // Suppression du patient de la liste des patient
                const index = this.state.liste_patient.findIndex((patient) => patient.id === patient_id);
                const liste_patient = [...this.state.liste_patient];
                liste_patient.splice(index, 1);
                this.setState({
                    liste_patient,
                });
                if (refused === true) {
                    // Met à jour l'indicateur dans le menu
                    this.props.newPatient_minus_one();
                }
            })
            .catch((error) => {
                alert('Impossible de supprimer ce patient');
            });
    }

    /**
     * Change la durée de rendez-vous d'un patient donnée
     * @param {int} patient_id: id du patient à changer la durée de rendez-vous
     * @param {object} e:
     */
    change_rdv_duration = (patient_id, e, value) => {
        const rdv_duration = moment.duration(value, 'minutes').format('HH:mm:ss');
        axiosAuth.put(`/ortho/patient/${patient_id}/update/`, {
            rdv_duration,
        })
            .then((response) => {
                this.setState({
                    successChange: true,
                });
            })
            .catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const list_errors = error.response.data.errors;
                list_errors.forEach((error) => {
                    errors.push(error.message);
                    errorIndicator[error.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                });
            });
    };

    /**
     * Ajoute un patient à la liste
     * @param {object} new_patient: information du patient dans un object
     */
    ajout_patient = (new_patient) => {
        this.setState({
            liste_patient: [...this.state.liste_patient, new_patient],
        });
    };

    /**
     * Ouvre le dialog de confirmation et met à jour le state patient_id
     * @param {int} patient_id : id du patient
     * @param {bool} refused : permet de savoir si l'ortho a refusé ou supprimé un patient
     */
    handleDeletePatient(patient_id, refused) {
        this.setState({
            patient_id,
            refused,
            showConfirme: true,
        });
    }


    /**
     * liste des patients non active représenté sous forme de tableau.
     * Bouton d'activation présent pour pouvoir activé le patient
     */
    listPatient_nonActive = () => {
        const { liste_patient } = this.state;
        const { classes } = this.props;
        return (
            <TableContainer className={classes.tableNonActive}>
                <Table size="small" aria-label="liste-patient-nonActive">
                    <TableHead>
                        <TableRow className={classes.rowTitle}>
                            <TitleCell colSpan={3}>Liste des patients non activés</TitleCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {liste_patient.map((patient) => (
                            !patient.is_active ? (
                                <TableRow className={classes.tableRow} key={patient.id}>
                                    <StyledTableCell style={{ width: '60%' }}>
                                        {patient.nom}
                                        {' '}
                                        {patient.prenom}
                                    </StyledTableCell>
                                    <StyledTableCell style={{ textAlign: 'center' }}>
                                        {(this.state.activatedPatient_id === patient.id && this.state.loading)
                                            ? <CircularProgress size={20} />
                                            : (
                                                <Button
                                                    className={classes.activeButton}
                                                    onClick={this.activate_patient.bind(this, patient.id)}
                                                >
                                                Accepter
                                                </Button>
                                            )}
                                    </StyledTableCell>
                                    <StyledTableCell>
                                        <Button
                                            color="secondary"
                                            onClick={this.handleDeletePatient.bind(this, patient.id, true)}
                                        >
                                            Refuser
                                        </Button>
                                    </StyledTableCell>
                                </TableRow>
                            ) : undefined
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        );
    };

    valuetext = (value) => `${value}m`;

    /**
     * Liste des patients active représenté sous forme de tableau.
     * Bouton de suppression disponbile pour supprimé le patient
     * SelectBox disponible pour changer la durée de rendez-vous d'un patient donné
     */
    listPatient_Active = () => {
        const { liste_patient } = this.state;
        const { classes } = this.props;
        const marks = [{ value: 30, label: '30min' }, { value: 60, label: '1h' }, { value: 90, label: '1h30' },
            { value: 120, label: '2h' },
        ];
        return (
            <TableContainer>
                <Table size="small" aria-label="liste-patient-active">
                    <TableHead>
                        <TableRow className={classes.rowTitle}>
                            <TitleCell colSpan={1}>Liste des patients</TitleCell>
                            <TitleCell colSpan={2}>Durée des rendez-vous</TitleCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {liste_patient.map((patient) => (
                            patient.is_active ? (
                                <TableRow className={classes.tableRow} key={patient.id}>
                                    <StyledTableCell>
                                        {' '}
                                        {patient.nom}
                                        {' '}
                                        {patient.prenom}
                                        {' '}
                                    </StyledTableCell>
                                    <StyledTableCell>
                                        <Slider
                                            name="rdv_duration"
                                            defaultValue={moment.duration(patient.details.rdv_duration).asMinutes()}
                                            getAriaValueText={this.valuetext}
                                            aria-labelledby="slider-patient-rdvDuration"
                                            onChangeCommitted={this.change_rdv_duration.bind(this, patient.id)}
                                            step={15}
                                            marks={marks}
                                            min={15}
                                            max={120}
                                            valueLabelFormat={this.valuetext}
                                            valueLabelDisplay="auto"
                                            className={classes.slider}
                                        />
                                    </StyledTableCell>
                                    <StyledTableCell>
                                        <Button
                                            className={classes.buttonDelete}
                                            color="secondary"
                                            variant="contained"
                                            onClick={this.handleDeletePatient.bind(this, patient.id, false)}
                                        >
                                            Supprimer
                                        </Button>
                                    </StyledTableCell>
                                </TableRow>
                            ) : undefined
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        );
    };

    /**
     * Dialog de demande confirmation lorsque l'ortho refuse ou supprime un patient
     */
    dialogConfirme = () => {
        const { showConfirme, refused } = this.state;
        const { classes } = this.props;
        return (
            <Dialog
                open={showConfirme}
                onClose={this.handleCloseConfirme}
                aria-labelledby="alert-supprime-patient"
                aria-describedby="alert-confirmation"
            >
                <DialogTitle id="alert-supprime-patient">
Êtes-vous sûr de vouloir
                    {refused ? 'refuser' : 'supprimer'}
                    {' '}
ce
                    patient ?
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-confirmation">
                        Ce patient sera définitivement supprimé
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={this.handleCloseConfirme} color="primary">
                        Annuler
                    </Button>
                    <Button
                        className={classes.buttonDelete}
                        onClick={this.supprime_patient.bind(this)}
                        color="secondary"
                        variant="contained"
                        autoFocus
                    >
                        {refused ? 'Refuser' : 'Supprimer'}
                    </Button>
                </DialogActions>
            </Dialog>
        );
    };

    handleCloseAlert = (event, reason) => {
        if (reason === 'clickaway') return;
        this.setState({
            successChange: false,
            errors: [],
        });
    };

    handleCloseConfirme = () => {
        this.setState({ showConfirme: false });
    };

    /**
     * Récupére les changements de messages du socket
     */
    componentDidUpdate(prevProps, prevState, snapshot) {
        if (prevProps.socket_message !== this.props.socket_message) {
            this.socket_listener(this.props.socket_message);
        }
    }


    /**
     * Load la liste des patient et indique la page a été refresh
     */
    componentDidMount() {
        this.load_patient();
    }


    render() {
        const { successChange, errors } = this.state;
        return (
            <>
                <this.dialogConfirme />
                <Container maxWidth="sm">
                    <Snackbar
                        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                        open={successChange}
                        autoHideDuration={1500}
                        onClose={this.handleCloseAlert}
                    >
                        <Alert onClose={this.handleCloseAlert} variant="filled" severity="success">
                            Modification effectuée !
                        </Alert>
                    </Snackbar>
                    {errors.map((error) => (
                        <Snackbar
                            key={error}
                            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                            open={errors.length > 0}
                            autoHideDuration={3000}
                            onClose={this.handleCloseAlert}
                        >
                            <Alert
                                onClose={this.handleCloseAlert}
                                variant="filled"
                                severity="error"
                                key={error}
                            >
                                {' '}
                                {error}
                                {' '}

                            </Alert>
                        </Snackbar>
                    ))}
                    <AjoutPatientModal ajout_patient={this.ajout_patient} />
                    <this.listPatient_nonActive />
                    <this.listPatient_Active />
                </Container>
            </>
        );
    }
}


const mapStateToProps = (state) => ({
    socket_message: state.alerteReducer.socket_message,
});


const mapDispatchToProps = (dispatch) => ({
    newPatient_minus_one: () => dispatch(actions_alerte.newPatient_minus_one()),
});

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles)(listePatientPage));

import React, { Component } from 'react';
import PropTypes from 'prop-types';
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
import AjoutPatientModal from './AjoutPatient.modal';
import * as actionsAlerte from '#actions/alerte';

durationFormat(moment);


const styles = () => ({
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

const TitleCell = withStyles(() => ({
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
            listPatient: [],
            activatedPatientId: -1,
            loading: false,
            successChange: false,
            showConfirme: false,
            refused: false,
            patientId: -1,
            errors: [],
        };
        this.deletePatient = this.deletePatient.bind(this);
        this.handleDeletePatient = this.handleDeletePatient.bind(this);
        this.activePatient = this.activePatient.bind(this);
        this.changePatientRdvDuration = this.changePatientRdvDuration.bind(this);
    }


    /**
     * Load la liste des patient et indique la page a été refresh
     */
    componentDidMount() {
        this.getListPatient();
    }

    /**
     * Récupére les changements de messages du socket
     */
    componentDidUpdate(prevProps) {
        const { socketMessage } = this.props;
        if (prevProps.socketMessage !== socketMessage) {
            this.socketListener(socketMessage);
        }
    }


    getEventHandler(event) {
        if (event === 'NEW_PATIENT') {
            return this.addPatient;
        } throw Error('invalid event');
    }

    /**
     * Liste de tous les patient (actif ou non) que possède l'orthophoniste
     */
    getListPatient() {
        axiosAuth.get('/ortho/patient/')
            .then((response) => {
                this.setState({
                    listPatient: response.data,
                });
            });
    }


    /**
     * Ajoute un patient à la liste
     * @param {object} newPatient: information du patient dans un object
     */
    addPatient = ({ patient }) => {
        this.setState((state) => {
            const listPatient = [...state.listPatient, patient];
            return {
                listPatient,
            };
        });
    };


    /**
     * liste des patients non active représenté sous forme de tableau.
     * Bouton d'activation présent pour pouvoir activé le patient
     */
    listPatientNonActive = () => {
        const { listPatient, activatedPatientId, loading } = this.state;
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
                        {listPatient.map((patient) => (
                            !patient.is_active ? (
                                <TableRow className={classes.tableRow} key={patient.id}>
                                    <StyledTableCell style={{ width: '60%' }}>
                                        {patient.nom}
                                        {patient.prenom}
                                    </StyledTableCell>
                                    <StyledTableCell style={{ textAlign: 'center' }}>
                                        {(activatedPatientId === patient.id && loading)
                                            ? <CircularProgress size={20} />
                                            : (
                                                <Button
                                                    className={classes.activeButton}
                                                    onClick={() => this.activePatient(patient.id)}
                                                >
                                                Accepter
                                                </Button>
                                            )}
                                    </StyledTableCell>
                                    <StyledTableCell>
                                        <Button
                                            color="secondary"
                                            onClick={
                                                () => this.handleDeletePatient(patient.id, true)
                                            }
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
    listPatientActive = () => {
        const { listPatient } = this.state;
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
                        {listPatient.map((patient) => (
                            patient.is_active ? (
                                <TableRow className={classes.tableRow} key={patient.id}>
                                    <StyledTableCell>
                                        {`${patient.prenom} ${patient.nom}`}
                                    </StyledTableCell>
                                    <StyledTableCell>
                                        <Slider
                                            name="rdv_duration"
                                            defaultValue={
                                                moment.duration(patient.details.rdv_duration)
                                                    .asMinutes()
                                            }
                                            getAriaValueText={this.valuetext}
                                            aria-labelledby="slider-patient-rdvDuration"
                                            onChangeCommitted={
                                                (e, value) => this.changePatientRdvDuration(
                                                    patient.id, e, value,
                                                )
                                            }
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
                                            onClick={
                                                () => this.handleDeletePatient(patient.id, false)
                                            }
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
                    ce patient ?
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
                        onClick={this.deletePatient}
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
     * Change la durée de rendez-vous d'un patient donnée
     * @param {int} patientId: id du patient à changer la durée de rendez-vous
     * @param {object} e:
     */
    changePatientRdvDuration(patientId, e, value) {
        const rdvDuration = moment.duration(value, 'minutes').format('HH:mm:ss');
        axiosAuth.put(`/ortho/patient/${patientId}/update/`, {
            rdv_duration: rdvDuration,
        })
            .then(() => {
                this.setState({
                    successChange: true,
                });
            })
            .catch((error) => {
                const errors = [];
                const listErrors = error.response.data.errors;
                listErrors.forEach((err) => {
                    errors.push(err.message);
                });
                this.setState({
                    errors,
                });
            });
    }

    /**
     * Ouvre le dialog de confirmation et met à jour le state patientId
     * @param {int} patientId : id du patient
     * @param {bool} refused : permet de savoir si l'ortho a refusé ou supprimé un patient
     */
    handleDeletePatient(patientId, refused) {
        this.setState({
            patientId,
            refused,
            showConfirme: true,
        });
    }


    /**
     * Supprime un patient lorsqu'on a cliqué sur supprimé, et met à jour la liste des patient
     * affiché.
     * Demande à l'orthophoniste confirmation avant suppresion
     * @param {int} patientId: id du patient à supprimé
     * @param {bool} refused: permet de savoir si le patient a été supprimé ou refusé
     */
    deletePatient() {
        const { patientId, refused, listPatient } = this.state;
        const { newPatientMinusOne } = this.props;
        this.handleCloseConfirme();
        axiosAuth.delete(`/ortho/patient/${patientId}/supprime/`)
            .then(() => {
                // Suppression du patient de la liste des patient
                const index = listPatient.findIndex((patient) => patient.id === patientId);
                this.setState((state) => {
                    const list = [...state.listPatient];
                    list.splice(index, 1);
                    return {
                        listPatient: list,
                    };
                });
                if (refused === true) {
                    // Met à jour l'indicateur dans le menu
                    newPatientMinusOne();
                }
            })
            .catch(() => {
                alert('Impossible de supprimer ce patient');
            });
    }


    /**
     * Active le patient lorsqu'on a cliqué sur le bouton activé et met à jour la liste des
     * patient affiché, émet l'action nonActive_patient_diminish pour
     * mettre à jour l'icone "Nouveau"
     * à côté de l'onglet "liste des patients"
     * @param {int} patientId: id du patient à activer
     */
    activePatient(patientId) {
        const { listPatient } = this.state;
        const { newPatientMinusOne } = this.props;
        this.setState({
            activatedPatientId: patientId,
            loading: true,
        });
        axiosAuth.put(`/ortho/patient/${patientId}/activation/`)
            .then(() => {
                const index = listPatient.findIndex((patient) => patient.id === patientId);
                this.setState((state) => {
                    const list = [...state.listPatient];
                    list[index].is_active = true;
                    return {
                        listPatient: list,
                    };
                });
                // Met à jour l'indicateur dans le menu
                newPatientMinusOne();
            })
            .catch(() => {
                this.setState({
                    loading: false,
                });
                alert("Impossible d'activer ce patient");
            });
    }

    /**
     * Met à jour la page en tant réel via les messages du socket
     * @param {object} socketMessage
     */
    socketListener(socketMessage) {
        const { event } = socketMessage;
        const handler = this.getEventHandler(event);
        return handler(socketMessage);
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
                                {error}
                            </Alert>
                        </Snackbar>
                    ))}
                    <AjoutPatientModal addPatient={this.addPatient} />
                    <this.listPatientNonActive />
                    <this.listPatientActive />
                </Container>
            </>
        );
    }
}


const mapStateToProps = (state) => ({
    socketMessage: state.alerteReducer.socketMessage,
});


const mapDispatchToProps = (dispatch) => ({
    newPatientMinusOne: () => dispatch(actionsAlerte.newPatientMinusOne()),
});

listePatientPage.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    newPatientMinusOne: PropTypes.func.isRequired,
    socketMessage: PropTypes.shape({
        event: PropTypes.string,
        debut: PropTypes,
        patient: PropTypes.objectOf(PropTypes.string),
        confirme: PropTypes.bool,
    }),
};

listePatientPage.defaultProps = {
    socketMessage: null,
};

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles)(listePatientPage));

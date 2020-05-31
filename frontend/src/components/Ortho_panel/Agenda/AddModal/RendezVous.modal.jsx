import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
    Button,
    CircularProgress,
    DialogActions,
    DialogContent,
    FormControl,
    FormControlLabel,
    FormGroup,
    Input,
    InputLabel,
    MenuItem,
    Select,
    Switch,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import Alert from '@material-ui/lab/Alert';
import moment from 'moment';
import { connect } from 'react-redux';
import axiosAuth from '#components/Axios';
import * as actionsAlerte from '#actions/alerte';

const styles = () => ({
    tabTitle: {
        fontSize: 12,
        color: '#be6b02',
    },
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
    input: {
        width: '50%',
    },
});

class RendezVousModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: props.dateDebut,
            heureDebut: props.heureDebut,
            heureFin: props.heureFin,
            patient: '',
            commentaire: '',
            listPatient: [],
            confirme: true,
            errors: [],
            errorIndicator: {},
            loading: false,
        };
    }

    componentDidMount() {
        this.getListPatient();
    }

    /**
     * Charge les patients que l'ortho possède
     */
    getListPatient() {
        axiosAuth.get('/ortho/patient/active/')
            .then((response) => {
                this.setState({
                    listPatient: response.data,
                });
            }).catch((error) => {
                console.log('error', error);
            });
    }

    /**
     * Gére le formulaire, envoie une erreur en cas de début avant
     * fin ou de non selection de patient * ou parse les datas à envoyer à la Base de donnée
     */
    handleSubmit = () => {
        const {
            dateDebut, heureDebut, heureFin, patient, commentaire, confirme,
        } = this.state;
        const errors = [];
        const errorIndicator = {};
        const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
        const endDateTime = moment(`${dateDebut} ${heureFin}`).toDate();
        if (!patient) {
            errors.push('Veuillez choisir un patient');
            errorIndicator.patient = true;
        }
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
                patient,
                commentaire,
                confirme,
            };
            this.createRdv(data);
        }
    };


    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
        });
    };

    /**
     * Enregistre le rendez-vous lorsqu'on appuie sur Entré
     */
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleSubmit();
        }
    };


    /**
     * Change le state confirme via le switch
     */
    handleSwitch = (e) => {
        this.setState({
            [e.target.name]: e.target.checked,
        });
    };

    /**
     * Créer un rendez-vous dans la Base de donnée
     * @param  {} data: data a envoyer à la Base de donnée
     */
    createRdv(data) {
        const { newEvent, closeModal, newRdvPlusOne } = this.props;
        this.setState({ loading: true });
        axiosAuth.post('/ortho/rendez_vous/create/', data)
            .then((response) => {
                const newRdv = response.data;
                newEvent(newRdv, 'rdv');
                closeModal();
                const today = new Date();
                if (data.debut >= today && data.confirme === false) {
                    newRdvPlusOne();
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
            commentaire, confirme, errors, loading,
            dateDebut, heureDebut, heureFin, listPatient, patient, errorIndicator,
        } = this.state;
        const { classes } = this.props;
        return (
            <>
                <DialogContent onKeyPress={this.handleKeyPress}>
                    {errors.map((error) => (
                        <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                    ))}

                    <form noValidate>
                        <FormControl fullWidth error={errorIndicator.patient}>
                            <InputLabel id="choix-patient-input">Choix du patient</InputLabel>
                            <Select
                                labelId="choix-patient-input"
                                id="select-input"
                                value={patient}
                                name="patient"
                                onChange={this.handleInputChange}
                            >
                                {listPatient.map((pat) => (
                                    <MenuItem value={pat.id} key={pat.id}>
                                        {pat.prenom}
                                        {' '}
                                        {pat.nom}
                                    </MenuItem>
                                ))}

                            </Select>
                        </FormControl>

                        <FormControl error={errorIndicator.debut || errorIndicator.fin} fullWidth>
                            <InputLabel htmlFor="jour-input">Jour</InputLabel>
                            <Input
                                name="dateDebut"
                                type="date"
                                id="jour-input"
                                value={dateDebut}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>
                        <FormControl
                            error={errorIndicator.debut || errorIndicator.date}
                            margin="normal"
                            className={classes.input}
                        >
                            <InputLabel htmlFor="heureDebut-input">Heure de début</InputLabel>
                            <Input
                                name="heureDebut"
                                type="time"
                                id="heureDebut-input"
                                value={heureDebut}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>
                        <FormControl
                            error={errorIndicator.fin || errorIndicator.date}
                            margin="normal"
                            className={classes.input}
                        >
                            <InputLabel htmlFor="heureFin-input">Heure de fin</InputLabel>
                            <Input
                                name="heureFin"
                                type="time"
                                id="heureFin-input"
                                value={heureFin}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>
                        <FormControl error={errorIndicator.commentaire} fullWidth>
                            <InputLabel htmlFor="commentaire-input">Commentaire (Optionnel)</InputLabel>
                            <Input
                                name="commentaire"
                                type="text"
                                id="commentaire-input"
                                multiline
                                rows={4}
                                value={commentaire}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>
                        <FormGroup row>
                            <FormControlLabel
                                control={
                                    <Switch name="confirme" checked={confirme} onChange={this.handleSwitch} />
                                }
                                label="Confirmer le rendez-vous"
                            />
                        </FormGroup>
                    </form>
                </DialogContent>
                <DialogActions>
                    {(!confirme) ? '' : <div className="col text-muted">Un email sera envoyé au patient</div>}
                    {(loading && confirme) ? (
                        <Button className={classes.button} variant="contained" disabled>
                            <CircularProgress size={24} />
                            Envoi du mail...
                        </Button>
                    ) : (
                        <Button
                            className={classes.button}
                            variant="contained"
                            onClick={this.handleSubmit}
                        >
                            Ajouter
                        </Button>
                    )}
                </DialogActions>
            </>
        );
    }
}

const mapDispatchToProps = (dispatch) => ({
    newRdvPlusOne: () => dispatch(actionsAlerte.newRdvPlusOne()),
});

RendezVousModal.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    newRdvPlusOne: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    dateDebut: PropTypes.string.isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};

export default connect(null, mapDispatchToProps)(withStyles(styles)(RendezVousModal));

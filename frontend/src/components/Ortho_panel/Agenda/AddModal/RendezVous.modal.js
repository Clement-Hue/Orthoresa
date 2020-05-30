import React, { Component } from 'react';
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
import * as actions_alerte from '#actions/alerte';

const styles = (theme) => ({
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

class Rendez_vousModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: this.props.dateDebut,
            heureDebut: this.props.heureDebut,
            heureFin: this.props.heureFin,
            patient: '',
            commentaire: '',
            list_patient: [],
            confirme: true,
            errors: [],
            errorIndicator: {},
            loading: false,
        };
    }

    /**
     * Créer un rendez-vous dans la Base de donnée
     * @param  {} data: data a envoyer à la Base de donnée
     */
    Create_Rendez_vous(data) {
        this.setState({ loading: true });
        axiosAuth.post('/ortho/rendez_vous/create/', data)
            .then((response) => {
                const new_rdv = response.data;
                this.props.new_event(new_rdv, 'rdv');
                this.props.closeModal();
                const today = new Date();
                if (data.debut >= today && data.confirme === false) {
                    this.props.newRdv_plus_one();
                }
            }).catch((error) => {
                const errors = [];
                const errorIndicator = {};
                const list_errors = error.response.data.errors;
                list_errors.forEach((error) => {
                    errors.push(error.message);
                    errorIndicator[error.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                    loading: false,
                });
            });
    }

    /**
     * Charge les patients que l'ortho possède
     */
    load_Patients() {
        axiosAuth.get('/ortho/patient/active/')
            .then((response) => {
                this.setState({
                    list_patient: response.data,
                });
            }).catch((error) => {
                console.log('error', error);
            });
    }

    /**
     * Gére le formulaire, envoie une erreur en cas de début avant fin ou de non selection de patient
     * ou parse les datas à envoyer à la Base de donnée
     */
    handleSubmit = () => {
        const errors = [];
        const errorIndicator = {};
        const startDateTime = moment(`${this.state.dateDebut} ${this.state.heureDebut}`).toDate();
        const endDateTime = moment(`${this.state.dateDebut} ${this.state.heureFin}`).toDate();
        if (!this.state.patient) {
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
                patient: this.state.patient,
                commentaire: this.state.commentaire,
                confirme: this.state.confirme,
            };
            this.Create_Rendez_vous(data);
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

    componentDidMount() {
        this.load_Patients();
    }

    render() {
        const { dateDebut, heureDebut, heureFin } = this.state;
        const { commentaire, confirme, errors } = this.state;
        const { list_patient, patient, errorIndicator } = this.state;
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
                                {list_patient.map((patient, key) => (
                                    <MenuItem value={patient.id} key={key}>
                                        {patient.prenom}
                                        {' '}
                                        {patient.nom}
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
                    {(this.state.loading && confirme) ? (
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
    newRdv_plus_one: () => dispatch(actions_alerte.newRdv_plus_one()),
});

export default connect(null, mapDispatchToProps)(withStyles(styles)(Rendez_vousModal));

import React, { Component } from 'react';
import {
    Button,
    CircularProgress,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    FormGroup,
    Input,
    InputLabel,
    Switch,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import Alert from '@material-ui/lab/Alert';
import moment from 'moment';
import { connect } from 'react-redux';
import axiosAuth from '#components/Axios';
import * as actions_alerte from '#actions/alerte';


const styles = (theme) => ({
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


class ModifRdvModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: moment(this.props.rdv.debut).format('YYYY-MM-DD'),
            heureDebut: this.props.heureDebut,
            heureFin: this.props.heureFin,
            commentaire: this.props.rdv.commentaire,
            confirme: this.props.rdv.confirme,
            errors: [],
            errorIndicator: {},
            alert_mail: false,
            loading: false,
        };
    }

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée, et met à jour
     * l'icone du menu, ou en cas d'erreur, les affiches à l'utilisateur
     * @param  {} data: data à envoyer à la Base de donnée
     */
    Modify_Rendez_vous(data) {
        this.setState({ loading: true });
        axiosAuth.put(`/ortho/rendez_vous/${this.props.rdv.id}/update/`, data)
            .then((response) => {
                const update_rdv = response.data;
                this.props.update_event(update_rdv, 'rdv');
                this.props.closeModal();
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été confirmé
                const today = new Date();
                if (data.debut >= today && this.props.rdv.confirme === false && data.confirme === true) {
                    this.props.newRdv_minus_one();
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
     * Gére l'envoie du formulaire, émet une erreur si le début est avant la fin
     * ou créer les datas à envoyer à la Base de donnée
     */
    handleSubmit = () => {
        const startDateTime = moment(`${this.state.dateDebut} ${this.state.heureDebut}`).toDate();
        const endDateTime = moment(`${this.state.dateDebut} ${this.state.heureFin}`).toDate();
        const errors = [];
        const errorIndicator = {};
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
                commentaire: this.state.commentaire,
                confirme: this.state.confirme,
            };
            this.Modify_Rendez_vous(data);
        }
    };


    /**
     * Met à jour les states du formulaire en cas d'event onChange
     * Alerte d'envoie d'un mail si la date ou l'heure de début du rendez-vous a changé
     * d'un rendez-vous déjà confirmé
     * @param  {} e
     */
    handleInputChange = (e) => {
        const { confirme, alert_mail } = this.state;
        // met sous format pour pouvoir comparé avec dateDebut
        const rdv_debut = moment(this.props.rdv.debut).format('YYYY-MM-DD');
        this.setState({
            [e.target.name]: e.target.value,
        }, () => {
            if (confirme === true && (rdv_debut !== this.state.dateDebut || this.props.heureDebut !== this.state.heureDebut)) {
                this.setState({ alert_mail: true });
            } else if (alert_mail === true) {
                this.setState({ alert_mail: false });
            }
        });
    };

    /**
     * Change le state du checkbox "confirmer" et indique qu'un mail sera envoyé
     * @param  {} e
     */
    handleSwitch = (e) => {
        this.setState({
            [e.target.name]: e.target.checked,
            alert_mail: e.target.checked,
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

    render() {
        const {
            dateDebut, heureDebut, heureFin, commentaire,
        } = this.state;
        const { errors, alert_mail, errorIndicator } = this.state;
        const { classes } = this.props;
        return (
            <>
                <DialogTitle>
                    Modifier le rendez-vous
                </DialogTitle>
                <DialogContent onKeyPress={this.handleKeyPress} dividers>
                    <form noValidate>
                        {errors.map((error) => (
                            <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                        ))}

                        <FormControl fullWidth error={errorIndicator.debut || errorIndicator.fin}>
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
                            margin="normal"
                            className={classes.input}
                            error={errorIndicator.debut || errorIndicator.date}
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
                            margin="normal"
                            className={classes.input}
                            error={errorIndicator.fin || errorIndicator.date}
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
                        <FormControl fullWidth error={errorIndicator.commentaire}>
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
                        <FormGroup hidden={this.props.rdv.confirme} row>
                            <FormControlLabel
                                control={
                                    <Switch name="confirme" checked={this.state.confirme} onChange={this.handleSwitch} />
                                }
                                label="Confirmer le rendez-vous"
                            />
                        </FormGroup>

                    </form>
                </DialogContent>
                <DialogActions>
                    <div hidden={!alert_mail} className="col text-muted">Un email sera envoyé au patient</div>
                    {(this.state.loading && alert_mail) ? (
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
Enregistrer
                        </Button>
                    )}
                </DialogActions>
            </>
        );
    }
}

const mapDispatchToProps = (dispatch) => ({
    newRdv_minus_one: () => dispatch(actions_alerte.newRdv_minus_one()),
});

export default connect(null, mapDispatchToProps)(withStyles(styles)(ModifRdvModal));

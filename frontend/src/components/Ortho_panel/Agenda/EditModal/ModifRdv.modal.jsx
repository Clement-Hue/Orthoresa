import React, { Component } from 'react';
import PropTypes from 'prop-types';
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
import * as actionsAlerte from '#actions/alerte';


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
    input: {
        width: '50%',
    },
});


class ModifRdvModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: moment(props.rdv.debut).format('YYYY-MM-DD'),
            heureDebutState: props.heureDebut,
            heureFinState: props.heureFin,
            commentaire: props.rdv.commentaire,
            confirme: props.rdv.confirme,
            errors: [],
            errorIndicator: {},
            alertMail: false,
            loading: false,
        };
    }

    /**
     * Gére l'envoie du formulaire, émet une erreur si le début est avant la fin
     * ou créer les datas à envoyer à la Base de donnée
     */
    handleSubmit = () => {
        const {
            dateDebut, heureDebutState, heureFinState, commentaire, confirme,
        } = this.state;
        const startDateTime = moment(`${dateDebut} ${heureDebutState}`).toDate();
        const endDateTime = moment(`${dateDebut} ${heureFinState}`).toDate();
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
                commentaire,
                confirme,
            };
            this.modifRdv(data);
        }
    };


    /**
     * Met à jour les states du formulaire en cas d'event onChange
     * Alerte d'envoie d'un mail si la date ou l'heure de début du rendez-vous a changé
     * d'un rendez-vous déjà confirmé
     * @param  {} e
     */
    handleInputChange = (e) => {
        const { confirme, alertMail } = this.state;
        const { rdv, heureDebut } = this.props;
        // met sous format pour pouvoir comparé avec dateDebut
        const rdvDebut = moment(rdv.debut).format('YYYY-MM-DD');
        this.setState({
            [e.target.name]: e.target.value,
        }, () => {
            const { dateDebut, heureDebutState } = this.state;
            if (confirme === true && (rdvDebut !== dateDebut || heureDebut !== heureDebutState)) {
                this.setState({ alertMail: true });
            } else if (alertMail === true) {
                this.setState({ alertMail: false });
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
            alertMail: e.target.checked,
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
     * Envoie les modifications du rendez-vous à la Base de donnée, et met à jour
     * l'icone du menu, ou en cas d'erreur, les affiches à l'utilisateur
     * @param  {} data: data à envoyer à la Base de donnée
     */
    modifRdv(data) {
        const {
            updateEvent, closeModal, newRdvMinusOne, rdv,
        } = this.props;
        this.setState({ loading: true });
        axiosAuth.put(`/ortho/rendez_vous/${rdv.id}/update/`, data)
            .then((response) => {
                const updatedRdv = response.data;
                updateEvent(updatedRdv, 'rdv');
                closeModal();
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été confirmé
                const today = new Date();
                if (data.debut >= today && rdv.confirme === false && data.confirme === true) {
                    newRdvMinusOne();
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
            dateDebut, heureDebutState, heureFinState, commentaire, confirme,
            errors, alertMail, errorIndicator, loading,
        } = this.state;
        const { classes, rdv } = this.props;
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
                                name="heureDebutState"
                                type="time"
                                id="heureDebut-input"
                                value={heureDebutState}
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
                                name="heureFinState"
                                type="time"
                                id="heureFin-input"
                                value={heureFinState}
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
                        <FormGroup hidden={rdv.confirme} row>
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
                    <div hidden={!alertMail} className="col text-muted">Un email sera envoyé au patient</div>
                    {(loading && alertMail) ? (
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
    newRdvMinusOne: () => dispatch(actionsAlerte.newRdvMinusOne()),
});


ModifRdvModal.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    newRdvMinusOne: PropTypes.func.isRequired,
    updateEvent: PropTypes.func.isRequired,
    rdv: PropTypes.shape({
        debut: PropTypes.instanceOf(Date),
        fin: PropTypes.instanceOf(Date),
        id: PropTypes.string,
        patient: PropTypes.string,
        commentaire: PropTypes.string,
        confirme: PropTypes.bool,
        pris_par: PropTypes.string,
    }).isRequired,
    closeModal: PropTypes.func.isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};

export default connect(null, mapDispatchToProps)(withStyles(styles)(ModifRdvModal));

import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
    Button, DialogActions, DialogContent, FormControl, Input, InputLabel,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import Alert from '@material-ui/lab/Alert';
import moment from 'moment';
import axiosAuth from '#components/Axios';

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


class AbsenceModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dateDebut: props.dateDebut,
            heureDebut: props.heureDebut,
            dateFin: props.dateFin,
            heureFin: props.heureFin,
            raison: '',
            errors: [],
            errorIndicator: { date: false, debut: false, fin: false },
        };
    }


    /**
     * Gére l'envoie du formulaire, émet une erreur si le début est après la fin ou
     * créer les datas a envoyer ensuite à la base de déonne
     */
    handleSubmit = () => {
        const {
            dateDebut, dateFin, heureDebut, heureFin, raison,
        } = this.state;
        const startDateTime = moment(`${dateDebut} ${heureDebut}`).toDate();
        const endDateTime = moment(`${dateFin} ${heureFin}`).toDate();
        const errors = [];
        const errorIndicator = {};
        if (startDateTime >= endDateTime) {
            errors.push('Veuillez saisir des dates correctes');
            errorIndicator.date = true;
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = { debut: startDateTime, fin: endDateTime, raison };
            this.createAbsence(data);
        }
    };

    /**
     * Enregistre l'absence lorsqu'on appuie sur Entré
     */
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleSubmit();
        }
    };


    /**
     * @param  {} e
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
        });
    };

    /**
     * Créer une absence dans la base de donnée ou émet une erreur en cas de chevauchement
     * @param  {} data: donnée à envoyé à la Base de donnée
     */
    createAbsence(data) {
        const { newEvent, closeModal } = this.props;
        axiosAuth.post('/ortho/absence/create/', data)
            .then((response) => {
                const newAbs = response.data;
                newEvent(newAbs, 'abs');
                closeModal();
            }).catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const listErrors = error.response.data.errors;
                listErrors.forEach((err) => {
                    errors.push(err.message);
                    errorIndicator[err.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                });
            });
    }

    render() {
        const {
            dateDebut, heureDebut, dateFin, heureFin, raison,
        } = this.state;
        const { errors, errorIndicator } = this.state;
        const { classes } = this.props;
        return (
            <>
                <DialogContent onKeyPress={this.handleKeyPress}>
                    <form noValidate>
                        {errors.map((error) => (
                            <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                        ))}
                        <FormControl margin="dense" className={classes.input} error={errorIndicator.date || errorIndicator.debut}>
                            <InputLabel htmlFor="date-debut-input">Date de début</InputLabel>
                            <Input
                                name="dateDebut"
                                type="date"
                                id="date-debut-input"
                                value={dateDebut}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                        <FormControl margin="dense" className={classes.input} error={errorIndicator.date || errorIndicator.fin}>
                            <InputLabel htmlFor="date-fin-input">Date de fin</InputLabel>
                            <Input
                                name="dateFin"
                                type="date"
                                id="date-fin-input"
                                value={dateFin}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                        <FormControl margin="dense" className={classes.input} error={errorIndicator.date || errorIndicator.debut}>
                            <InputLabel htmlFor="heureDebut-input">Heure de début</InputLabel>
                            <Input
                                name="heureDebut"
                                type="time"
                                id="heureDebut-input"
                                value={heureDebut}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                        <FormControl margin="dense" className={classes.input} error={errorIndicator.date || errorIndicator.fin}>
                            <InputLabel htmlFor="heureFin-input">Heure de fin</InputLabel>
                            <Input
                                name="heureFin"
                                type="time"
                                id="heureFin-input"
                                value={heureFin}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                        <FormControl margin="normal" fullWidth error={errorIndicator.raison}>
                            <InputLabel htmlFor="raison-input">Raison (Optionnel</InputLabel>
                            <Input
                                name="raison"
                                type="text"
                                id="raison-input"
                                value={raison}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                    </form>
                </DialogContent>
                <DialogActions>
                    <Button className={classes.button} variant="contained" onClick={this.handleSubmit}>
                        Ajouter
                    </Button>
                </DialogActions>
            </>
        );
    }
}

AbsenceModal.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    closeModal: PropTypes.func.isRequired,
    newEvent: PropTypes.func.isRequired,
    dateDebut: PropTypes.string.isRequired,
    dateFin: PropTypes.string.isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};


export default withStyles(styles)(AbsenceModal);

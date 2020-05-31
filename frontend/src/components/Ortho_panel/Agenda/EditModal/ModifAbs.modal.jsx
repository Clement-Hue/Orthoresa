import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
    Button,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    Grid,
    Input,
    InputLabel,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import Alert from '@material-ui/lab/Alert';
import moment from 'moment';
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
    buttonDelete: {
        backgroundColor: '#ff4d4d',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#ff9999',
        },
        '&:hover': {
            backgroundColor: '#ff9999',
        },
    },
    input: {
        width: '50%',
    },
});


class ModifAbsModal extends Component {
    constructor(props) {
        super(props);
        const { absData } = this.props;
        this.state = {
            dateDebut: moment(absData.start).format('YYYY-MM-DD'),
            dateFin: moment(absData.end).format('YYYY-MM-DD'),
            heureDebut: moment(absData.start).format('HH:mm'),
            heureFin: moment(absData.end).format('HH:mm'),
            raison: absData.title, // le title c'est la raison pour une absence
            absId: absData.id.split('-')[0],
            errors: [],
            errorIndicator: {},
        };
    }


    /**
     * Gére le formulaire envoie une erreur en cas de début avant fin
     * ou créer les datas à envoyer à la Base de donnée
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
            this.modifAbs(data);
        }
    };

    /**
     * Supprime l'absence
     */
    handelDelete = () => {
        const { absId } = this.state;
        const { deleteEvent, closeModal } = this.props;
        axiosAuth.delete(`/ortho/absence/${absId}/supprime/`)
            .then(() => {
                deleteEvent({ id: absId }, 'abs');
                closeModal();
            });
    };


    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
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
     * Met à jour l'absence dans la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     */
    modifAbs(data) {
        const { updateEvent, closeModal } = this.props;
        const { absId } = this.state;
        axiosAuth.put(`/ortho/absence/${absId}/update/`, data)
            .then((response) => {
                const updatedAbs = response.data;
                updateEvent(updatedAbs, 'abs');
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
            dateDebut, dateFin, heureDebut, heureFin,
        } = this.state;
        const { raison, errors, errorIndicator } = this.state;
        const { classes } = this.props;
        return (
            <>
                <DialogTitle>
                    Modifier l'absence
                </DialogTitle>

                <DialogContent onKeyPress={this.handleKeyPress} dividers>
                    <form noValidate>
                        {errors.map((error) => (
                            <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                        ))}

                        <FormControl
                            margin="dense"
                            className={classes.input}
                            error={errorIndicator.date || errorIndicator.debut}
                        >
                            <InputLabel htmlFor="date-debut-input">Date de début</InputLabel>
                            <Input
                                name="dateDebut"
                                type="date"
                                id="date-debut-input"
                                value={dateDebut}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                        <FormControl
                            margin="dense"
                            className={classes.input}
                            error={errorIndicator.date || errorIndicator.fin}
                        >
                            <InputLabel htmlFor="date-fin-input">Date de fin</InputLabel>
                            <Input
                                name="dateFin"
                                type="date"
                                id="date-fin-input"
                                value={dateFin}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                        <FormControl
                            margin="dense"
                            className={classes.input}
                            error={errorIndicator.date || errorIndicator.debut}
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
                            margin="dense"
                            className={classes.input}
                            error={errorIndicator.date || errorIndicator.fin}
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
                    <Grid container justify="space-between">
                        <Button
                            className={classes.buttonDelete}
                            variant="contained"
                            color="secondary"
                            onClick={this.handelDelete}
                        >
                            Supprimer
                        </Button>
                        <Button
                            className={classes.button}
                            variant="contained"
                            onClick={this.handleSubmit}
                        >
                            Enregistrer
                        </Button>
                    </Grid>
                </DialogActions>
            </>
        );
    }
}

ModifAbsModal.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    updateEvent: PropTypes.func.isRequired,
    closeModal: PropTypes.func.isRequired,
    deleteEvent: PropTypes.func.isRequired,
    absData: PropTypes.shape({
        start: PropTypes.instanceOf(Date),
        end: PropTypes.instanceOf(Date),
        title: PropTypes.string,
        id: PropTypes.string,
    }).isRequired,
};

export default withStyles(styles)(ModifAbsModal);

import React, { Component } from 'react';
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
        const { abs_data } = this.props;
        this.state = {
            dateDebut: moment(abs_data.start).format('YYYY-MM-DD'),
            dateFin: moment(abs_data.end).format('YYYY-MM-DD'),
            heureDebut: moment(abs_data.start).format('HH:mm'),
            heureFin: moment(abs_data.end).format('HH:mm'),
            raison: abs_data.title, // le title c'est la raison pour une absence
            abs_id: this.props.abs_data.id.split('-')[0],
            errors: [],
            errorIndicator: {},
        };
    }


    /**
     * Met à jour l'absence dans la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     */
    Modify_absence(data) {
        axiosAuth.put(`/ortho/absence/${this.state.abs_id}/update/`, data)
            .then((response) => {
                const update_abs = response.data;
                this.props.update_event(update_abs, 'abs');
                this.props.closeModal();
            }).catch((error) => {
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
    }


    /**
     * Gére le formulaire envoie une erreur en cas de début avant fin
     * ou créer les datas à envoyer à la Base de donnée
     */
    handleSubmit = () => {
        const startDateTime = moment(`${this.state.dateDebut} ${this.state.heureDebut}`).toDate();
        const endDateTime = moment(`${this.state.dateFin} ${this.state.heureFin}`).toDate();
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
            const data = { debut: startDateTime, fin: endDateTime, raison: this.state.raison };
            this.Modify_absence(data);
        }
    };

    /**
     * Supprime l'absence
     */
    handelDelete = () => {
        const { abs_id } = this.state;
        axiosAuth.delete(`/ortho/absence/${abs_id}/supprime/`)
            .then((response) => {
                this.props.delete_event(abs_id, 'abs');
                this.props.closeModal();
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
                            {' '}
Supprimer
                        </Button>
                        <Button
                            className={classes.button}
                            variant="contained"
                            onClick={this.handleSubmit}
                        >
                            {' '}
Enregistrer
                        </Button>
                    </Grid>
                </DialogActions>
            </>
        );
    }
}

export default withStyles(styles)(ModifAbsModal);

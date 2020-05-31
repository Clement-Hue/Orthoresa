import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
    MenuItem, InputLabel, Select, FormControl, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Switch, TextField,
    Button, Container, Snackbar, Typography,
} from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';
import { withStyles } from '@material-ui/core/styles';
import axiosAuth from '../../Axios';

const styles = (theme) => ({
    formControl: {
        margin: theme.spacing(3),
        minWidth: 200,
    },
    table: {
        minWidth: 650,
    },
    switchBase: {
        '&$checked': {
            color: '#CC2900',
        },
        '&$checked + $track': {
            backgroundColor: '#CC2900',
        },
    },
    checked: {},
    track: {},
    timePicker: {
        minWidth: 150,
    },
    button: {
        backgroundColor: '#d2691e',
        '&:hover': {
            backgroundColor: '#71310F',
        },
        marginTop: theme.spacing(3),
    },
});

class ParametrePage extends Component {
    constructor() {
        super();
        this.state = {
            jours: [],
            changement: false,
            successMessage: false,
            nbOpenWeeks: 0,
            errors: [],
            errorIndicator: {},
        };
        this.handleInputCheckbox = this.handleInputCheckbox.bind(this);
        this.handleInputHoraireChange = this.handleInputHoraireChange.bind(this);
    }

    /**
     * Charge les paramètres de l'ortho connecté au chargement de la page
     */
    componentDidMount() {
        this.getParametre();
    }

    /**
     * Fetch du serveur les paramètres courant de l'ortho connecté
     */
    getParametre() {
        axiosAuth.get('/ortho/parametre/')
            .then((response) => {
                const { data } = response;
                const jours = [];
                jours.push(data.lundi);
                jours.push(data.mardi);
                jours.push(data.mercredi);
                jours.push(data.jeudi);
                jours.push(data.vendredi);
                jours.push(data.samedi);
                this.setState({
                    jours,
                    nbOpenWeeks: data.nb_semaineOuverte_rdv,
                });
            })
            .catch(() => {
                alert('Erreur de chargement des paramètres');
            });
    }


    /**
     * Prépare les datas à envoyer au serveur
     */
    handleSubmit = () => {
        const { jours, nbOpenWeeks } = this.state;
        const data = {
            lundi: jours[0],
            mardi: jours[1],
            mercredi: jours[2],
            jeudi: jours[3],
            vendredi: jours[4],
            samedi: jours[5],
            nb_semaineOuverte_rdv: nbOpenWeeks,
        };
        this.updateParametre(data);
    }

    /**
     * Met à jour le state nb_semaineOuverte_rdv lorsque l'ortho modifie la plage
     * d'ouverture des renez -vous
     */
    handleSelectSemaine = (event) => {
        this.setState({
            nbOpenWeeks: event.target.value,
            changement: true,
        });
    }

    /**
     * Permet de fermer le snackbar qui pop quand les modifications ont été
     * effectuées
     */
    handleCloseAlert = (event, reason) => {
        if (reason === 'clickaway') return;
        this.setState({
            successMessage: false,
            errors: [],
        });
    }

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     * @param {int} jourId: id du jour modifié
     * @param {str} horaireName: permet de savoir quelle horaires a été modifié
     * @param {object} e: event
     */
    handleInputHoraireChange(jourId, horaireName, e) {
        e.preventDefault();
        const { jours } = this.state;
        const jour = jours.find((j) => j.id === jourId);
        switch (horaireName) {
        case 'debut_jour':
            jour.debut_jour = e.target.value;
            break;
        case 'debutPause_midi':
            jour.debutPause_midi = e.target.value;
            break;
        case 'finPause_midi':
            jour.finPause_midi = e.target.value;
            break;
        case 'fin_jour':
            jour.fin_jour = e.target.value;
            break;
        default: break;
        }
        this.setState({
            jours,
            changement: true,
        });
    }

    /**
     * Met à jour les day-off de l'ortho
     * @param {int} jourId: id du jour à activer ou désactiver
     * @param  {object} e : event
     */
    handleInputCheckbox(jourId, e) {
        const { jours } = this.state;
        jours.find((jour) => jour.id === jourId).jourOnOff = e.target.checked;
        this.setState({
            jours,
            changement: true,
        });
    }

    /**
     * Modifications des paramètres effectuées à envoyer au serveur
     * @param {object} data: data à put au serveur
     */
    updateParametre(data) {
        axiosAuth.put('/ortho/parametre/update/', data)
            .then(() => {
                this.setState({
                    errors: [],
                    errorIndicator: {},
                    successMessage: true,
                    changement: false,
                });
            })
            .catch((error) => {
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
            jours, changement, errors, successMessage, errorIndicator, nbOpenWeeks,
        } = this.state;
        const { classes } = this.props;
        return (
            <Container className="mb-5">
                <Typography variant="h4">
                        Paramètres
                </Typography>
                <Snackbar
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                    open={successMessage}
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
                        <Alert onClose={this.handleCloseAlert} variant="filled" severity="error" key={error}>{error}</Alert>
                    </Snackbar>
                ))}
                <FormControl
                    className={classes.formControl}
                    error={errorIndicator.nb_semaineOuverte_rdv}
                >
                    <InputLabel variant="outlined" id="select-plage-label">Ouverture de la plage de rendez-vous:</InputLabel>
                    <Select
                        labelId="select-plage-label"
                        onChange={this.handleSelectSemaine}
                        id="select-plage"
                        value={nbOpenWeeks}
                    >
                        <MenuItem value={0}>Fermé</MenuItem>
                        <MenuItem value={1}>1 semaine</MenuItem>
                        <MenuItem value={2}>2 semaines</MenuItem>
                        <MenuItem value={3}>3 semaines</MenuItem>
                        <MenuItem value={4}>4 semaines</MenuItem>
                        <MenuItem value={5}>5 semaines</MenuItem>
                        <MenuItem value={6}>6 semaines</MenuItem>
                        <MenuItem value={7}>7 semaines</MenuItem>
                        <MenuItem value={8}>8 semaines</MenuItem>
                    </Select>
                </FormControl>

                <TableContainer>
                    <Table className={classes.table} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Lundi</TableCell>
                                <TableCell>Mardi</TableCell>
                                <TableCell>Mercredi</TableCell>
                                <TableCell>Jeudi</TableCell>
                                <TableCell>Vendredi</TableCell>
                                <TableCell>Samedi</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>

                            <TableRow>
                                {jours.map((jour) => (
                                    <TableCell key={jour.id}>
                                        <Switch
                                            checked={jour.jourOnOff}
                                            onChange={(e) => this.handleInputCheckbox(jour.id, e)}
                                            value="jourOnOff"
                                            classes={{
                                                switchBase: classes.switchBase,
                                                track: classes.track,
                                                checked: classes.checked,
                                            }}
                                            inputProps={{ 'aria-label': 'primary checkbox' }}
                                        />
                                    </TableCell>
                                ))}
                            </TableRow>
                            <TableRow>
                                {jours.map((jour) => (
                                    <TableCell key={jour.id}>
                                        <TextField
                                            error={
                                                errorIndicator[jour.id] || errorIndicator.debut_jour
                                            }
                                            disabled={!jour.jourOnOff}
                                            id="time"
                                            label="Début de la journée"
                                            type="time"
                                            defaultValue={jour.debut_jour}
                                            className={classes.timePicker}
                                            InputLabelProps={{
                                                variant: 'outlined',
                                            }}
                                            onChange={(e) => this.handleInputHoraireChange(jour.id, 'debut_jour', e)}
                                        />
                                    </TableCell>
                                ))}
                            </TableRow>
                            <TableRow>
                                {jours.map((jour) => (
                                    <TableCell key={jour.id}>
                                        <TextField
                                            error={
                                                errorIndicator[jour.id]
                                                || errorIndicator.debutPause_midi
                                            }
                                            disabled={!jour.jourOnOff}
                                            id="time"
                                            label="Début de la pause du midi"
                                            type="time"
                                            defaultValue={jour.debutPause_midi}
                                            className={classes.timePicker}
                                            InputLabelProps={{
                                                variant: 'outlined',
                                            }}
                                            onChange={(e) => this.handleInputHoraireChange(jour.id, 'debutPause_midi', e)}
                                        />
                                    </TableCell>
                                ))}
                            </TableRow>
                            <TableRow>
                                {jours.map((jour) => (
                                    <TableCell key={jour.id}>
                                        <TextField
                                            error={
                                                errorIndicator[jour.id]
                                                || errorIndicator.finPause_midi
                                            }
                                            disabled={!jour.jourOnOff}
                                            id="time"
                                            label="Fin de la pause du midi"
                                            type="time"
                                            defaultValue={jour.finPause_midi}
                                            className={classes.timePicker}
                                            InputLabelProps={{
                                                variant: 'outlined',
                                            }}
                                            onChange={(e) => this.handleInputHoraireChange(jour.id, 'finPause_midi', e)}
                                        />
                                    </TableCell>
                                ))}
                            </TableRow>
                            <TableRow>
                                {jours.map((jour) => (
                                    <TableCell key={jour.id}>
                                        <TextField
                                            error={
                                                errorIndicator[jour.id] || errorIndicator.fin_jour
                                            }
                                            disabled={!jour.jourOnOff}
                                            id="time"
                                            label="Fin de la journée"
                                            type="time"
                                            defaultValue={jour.fin_jour}
                                            className={classes.timePicker}
                                            InputLabelProps={{
                                                variant: 'outlined',
                                            }}
                                            onChange={(e) => this.handleInputHoraireChange(jour.id, 'fin_jour', e)}
                                        />
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>

                <Button onClick={this.handleSubmit} className={classes.button} variant="contained" disabled={!changement}>
                    Enregistrer
                </Button>
            </Container>
        );
    }
}

ParametrePage.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
};


export default withStyles(styles)(ParametrePage);

import React, {Component} from 'react';
import moment from "moment";
import {Button, DialogActions, DialogContent, FormControl, Input, InputLabel} from "@material-ui/core";
import Alert from "@material-ui/lab/Alert";

class Absence extends Component {
    constructor() {
        super();
        this.state = {
            dateDebut: '',
            dateFin: '',
            heureDebut: '',
            heureFin: '',
            raison: '',
            errors: [],
            errorIndicator: {}
        };
    }

    handleSubmit = () => {
        const startDateTime = moment(this.state.dateDebut + ' ' + this.state.heureDebut).toDate();
        const endDateTime = moment(this.state.dateFin + ' ' + this.state.heureFin).toDate();
        let errors = [];
        let errorIndicator = {};
        if (startDateTime >= endDateTime) {
            errors.push('Veuillez saisir des dates correctes');
            errorIndicator.date = true
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors
            })
        } else {
            const data = {debut: startDateTime, fin: endDateTime, raison: this.state.raison};
            return data
        }
    };

    /**
     * Enregistre l'absence lorsqu'on appuie sur Entré
     */
    handleKeyPress = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            this.handleSubmit()
        }
    };


    /**
     * @param  {} e
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value
        })
    };


    render() {
        const {dateDebut, heureDebut, dateFin, heureFin, raison} = this.state;
        const {errors, errorIndicator} = this.state;
        const {classes} = this.props;
        return (
            <>
                <DialogContent onKeyPress={this.handleKeyPress}>
                    <form noValidate>
                        {errors.map(error => (
                            <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                        ))}
                        <FormControl margin="dense" className={classes.input}
                                     error={errorIndicator.date || errorIndicator.debut}>
                            <InputLabel htmlFor="date-debut-input">Date de début</InputLabel>
                            <Input
                                name="dateDebut"
                                type="date"
                                id="date-debut-input"
                                value={dateDebut}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                        <FormControl margin="dense" className={classes.input}
                                     error={errorIndicator.date || errorIndicator.fin}>
                            <InputLabel htmlFor="date-fin-input">Date de fin</InputLabel>
                            <Input
                                name="dateFin"
                                type="date"
                                id="date-fin-input"
                                value={dateFin}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                        <FormControl margin="dense" className={classes.input}
                                     error={errorIndicator.date || errorIndicator.debut}>
                            <InputLabel htmlFor="heureDebut-input">Heure de début</InputLabel>
                            <Input
                                name="heureDebut"
                                type="time"
                                id="heureDebut-input"
                                value={heureDebut}
                                onChange={this.handleInputChange}
                            />
                        </FormControl>

                        <FormControl margin="dense" className={classes.input}
                                     error={errorIndicator.date || errorIndicator.fin}>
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
        )
    }
}
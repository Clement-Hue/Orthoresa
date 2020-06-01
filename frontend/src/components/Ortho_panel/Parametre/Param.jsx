import React from 'react';
import PropTypes from 'prop-types';
import {
    MenuItem, InputLabel, Select, FormControl, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Switch, TextField,
    Container, Typography,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import { ButtonNormal } from '#components/share/Buttons';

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

function Param(props) {
    const {
        classes, jours, changement, errorIndicator, nbOpenWeeks,
        handleSubmit, handleSelectSemaine, handleInputCheckbox,
        handleInputHoraireChange,
    } = props;
    return (
        <Container className="mb-5">
            <Typography variant="h4">
                    Paramètres
            </Typography>

            <FormControl
                className={classes.formControl}
                error={errorIndicator.nb_semaineOuverte_rdv}
            >
                <InputLabel variant="outlined" id="select-plage-label">Ouverture de la plage de rendez-vous:</InputLabel>
                <Select
                    labelId="select-plage-label"
                    onChange={handleSelectSemaine}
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
                                        onChange={(e) => handleInputCheckbox(jour.id, e)}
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
                                        onChange={(e) => handleInputHoraireChange(jour.id, 'debut_jour', e)}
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
                                        onChange={(e) => handleInputHoraireChange(jour.id, 'debutPause_midi', e)}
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
                                        onChange={(e) => handleInputHoraireChange(jour.id, 'finPause_midi', e)}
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
                                        onChange={(e) => handleInputHoraireChange(jour.id, 'fin_jour', e)}
                                    />
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
            <ButtonNormal
                onClick={handleSubmit}
                disabled={!changement}
            >
                Enregistrer
            </ButtonNormal>
        </Container>
    );
}

Param.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    handleSubmit: PropTypes.func.isRequired,
    jours: PropTypes.arrayOf(PropTypes.object).isRequired,
    errorIndicator: PropTypes.objectOf(PropTypes.bool),
    handleSelectSemaine: PropTypes.func.isRequired,
    handleInputCheckbox: PropTypes.func.isRequired,
    handleInputHoraireChange: PropTypes.func.isRequired,
    changement: PropTypes.bool,
    nbOpenWeeks: PropTypes.number.isRequired,
};

Param.defaultProps = {
    errorIndicator: {},
    changement: false,
};

export default withStyles(styles)(Param);

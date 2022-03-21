import React from 'react';
import {
    MenuItem, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Switch, TextField,
    Container, Typography,
} from '@mui/material';
import {
    Day, ErrorParams, ChangeEvent, Horaire,
} from 'types';
import { ButtonNormal } from 'components/share/Buttons';
import { Theme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme: Theme) => ({
    formControl: {
        margin: '40px',
        minWidth: 300,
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
}));

const Param: React.FC<Props> = ({
    jours, disabled = false, handleInputHoraire, handleInputSwitch, handleNbOpenWeek,
    handleSubmit, nbOpenWeek, errors,
}) => {
    const classes = useStyles();
    return (
        <Container className="mb-5">
            <Typography variant="h4">
                Paramètres
            </Typography>
            <TextField
                id="select-openWeek"
                select
                name="nbOpenWeeks"
                label="Ouverture de la plage de rendez-vous:"
                className={classes.formControl}
                onChange={handleNbOpenWeek}
                value={nbOpenWeek}
                error={!!errors?.nbOpenWeek}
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
            </TextField>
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
                                        checked={jour.activate}
                                        onChange={(e) => handleInputSwitch(jour.id, e)}
                                        id={`activate-${jour.id}`}
                                        value="jourOnOff"
                                        classes={{
                                            switchBase: classes.switchBase,
                                            track: classes.track,
                                            checked: classes.checked,
                                        }}
                                        inputProps={{ 'aria-label': 'Activer la journée' }}
                                    />
                                </TableCell>
                            ))}
                        </TableRow>
                        <TableRow>
                            {jours.map((jour) => (
                                <TableCell key={jour.id}>
                                    <TextField
                                        error={!!(errors?.[jour.name]
                                            || errors?.[`${jour.name}.debutJour`])}
                                        disabled={!jour.activate}
                                        id={`start-day-${jour.id}`}
                                        label="Début de la journée"
                                        type="time"
                                        defaultValue={jour.start}
                                        className={classes.timePicker}
                                        InputLabelProps={{
                                            variant: 'outlined',
                                        }}
                                        onChange={
                                            (e) => handleInputHoraire(
                                                jour.id,
                                                Horaire.DEBUT_JOUR,
                                                e,
                                            )
                                        }
                                    />
                                </TableCell>
                            ))}
                        </TableRow>
                        <TableRow>
                            {jours.map((jour) => (
                                <TableCell key={jour.id}>
                                    <TextField
                                        error={!!(errors?.[jour.name]
                                            || errors?.[`${jour.name}.debutPauseMidi`])}
                                        disabled={!jour.activate}
                                        label="Début de la pause du midi"
                                        type="time"
                                        defaultValue={jour.startBreak}
                                        className={classes.timePicker}
                                        InputLabelProps={{
                                            variant: 'outlined',
                                        }}
                                        onChange={
                                            (e) => handleInputHoraire(
                                                jour.id,
                                                Horaire.DEBUT_PAUSE_MIDI,
                                                e,
                                            )
                                        }
                                    />
                                </TableCell>
                            ))}
                        </TableRow>
                        <TableRow>
                            {jours.map((jour) => (
                                <TableCell key={jour.id}>
                                    <TextField
                                        error={!!(errors?.[jour.name]
                                            || errors?.[`${jour.name}.finPauseMidi`])}
                                        disabled={!jour.activate}
                                        label="Fin de la pause du midi"
                                        type="time"
                                        defaultValue={jour.endBreak}
                                        className={classes.timePicker}
                                        InputLabelProps={{
                                            variant: 'outlined',
                                        }}
                                        onChange={
                                            (e) => handleInputHoraire(
                                                jour.id,
                                                Horaire.FIN_PAUSE_MIDI,
                                                e,
                                            )
                                        }
                                    />
                                </TableCell>
                            ))}
                        </TableRow>
                        <TableRow>
                            {jours.map((jour) => (
                                <TableCell key={jour.id}>
                                    <TextField
                                        error={!!(errors?.[jour.name] || errors?.[`${jour.name}.finJour`])}
                                        disabled={!jour.activate}
                                        id={`end-day-${jour.id}`}
                                        label="Fin de la journée"
                                        type="time"
                                        defaultValue={jour.end}
                                        className={classes.timePicker}
                                        InputLabelProps={{
                                            variant: 'outlined',
                                        }}
                                        onChange={
                                            (e) => handleInputHoraire(jour.id, Horaire.FIN_JOUR, e)
                                        }
                                    />
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
            <ButtonNormal
                onClick={handleSubmit}
                disabled={!disabled}
            >
                Enregistrer
            </ButtonNormal>
        </Container>
    );
};

interface Props {
    handleNbOpenWeek: (event: ChangeEvent) => void,
    handleInputHoraire: (jourId: number, horaireName: Horaire, e: ChangeEvent) => void,
    handleInputSwitch: (jourId: number, e: React.ChangeEvent<HTMLInputElement>) => void,
    handleSubmit: () => void,
    jours: Array<Day>,
    disabled?: boolean
    nbOpenWeek: number
    errors?: ErrorParams,
}

export default Param;

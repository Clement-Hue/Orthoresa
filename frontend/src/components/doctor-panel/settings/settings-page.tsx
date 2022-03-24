import React, { useEffect, useState } from 'react';
import {
    MenuItem, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Switch, TextField,
    Container, Typography,
} from '@mui/material';
import { DoctorSetting } from 'types';
import * as api from 'api';
import { ButtonNormal } from 'components/share/Buttons';
import { Theme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { FormHandler } from 'utils';
import { Form, FormikHelpers } from 'formik';
import { useAlertSnackbar } from 'components/share/alert-snackbar';
import { formatServError } from 'helper';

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

const SettingsPage: React.FC<{}> = () => {
    const classes = useStyles();
    const [values, setValues] = useState<DoctorSetting>();
    const { alertMessage } = useAlertSnackbar();

    useEffect(() => {
        (async () => {
            const data = await api.getDoctorSetting();
            setValues(data);
        })();
    }, []);

    const onSubmit = async (data: DoctorSetting, helper: FormikHelpers<DoctorSetting>) => {
        try {
            await api.updateDoctorSetting(data);
            alertMessage('success');
            helper.resetForm({ values: data });
        } catch (err) {
            alertMessage('error', formatServError(err));
        }
    };

    return (
        <Container className="mb-5">
            <Typography variant="h4">
                Paramètres
            </Typography>
            {values && (
                <FormHandler initialValues={values} onSubmit={onSubmit}>
                    {({
                        getFieldProps, values: formValues,
                    }) => (
                        <Form>
                            <TextField
                                id="select-openWeek"
                                select
                                label="Ouverture de la plage de rendez-vous:"
                                className={classes.formControl}
                                {...getFieldProps('nbOpenWeek')}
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
                                <Table className={classes.table} aria-label="Paramètre des horaires">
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
                                            {formValues?.days.map((day, index) => (
                                                <TableCell key={day.id}>
                                                    <Switch
                                                        id={`activate-${day.id}`}
                                                        checked={formValues?.days[index].activate}
                                                        classes={{
                                                            switchBase: classes.switchBase,
                                                            track: classes.track,
                                                            checked: classes.checked,
                                                        }}
                                                        inputProps={{ 'aria-label': 'Activer la journée' }}
                                                        {...getFieldProps(`days.${index}.activate`)}
                                                    />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                        <TableRow>
                                            {formValues?.days.map((day, index) => (
                                                <TableCell key={day.id}>
                                                    <TextField
                                                        disabled={!day.activate}
                                                        id={`start-day-${day.id}`}
                                                        label="Début de la journée"
                                                        type="time"
                                                        className={classes.timePicker}
                                                        InputLabelProps={{
                                                            variant: 'outlined',
                                                        }}
                                                        {...getFieldProps(`days.${index}.start`)}
                                                    />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                        <TableRow>
                                            {formValues?.days.map((day, index) => (
                                                <TableCell key={day.id}>
                                                    <TextField
                                                        disabled={!day.activate}
                                                        label="Début de la pause du midi"
                                                        type="time"
                                                        className={classes.timePicker}
                                                        InputLabelProps={{
                                                            variant: 'outlined',
                                                        }}
                                                        {...getFieldProps(`days.${index}.startBreak`)}
                                                    />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                        <TableRow>
                                            {formValues?.days.map((day, index) => (
                                                <TableCell key={day.id}>
                                                    <TextField
                                                        disabled={!day.activate}
                                                        label="Fin de la pause du midi"
                                                        type="time"
                                                        className={classes.timePicker}
                                                        InputLabelProps={{
                                                            variant: 'outlined',
                                                        }}
                                                        {...getFieldProps(`days.${index}.endBreak`)}
                                                    />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                        <TableRow>
                                            {formValues?.days.map((day, index) => (
                                                <TableCell key={day.id}>
                                                    <TextField
                                                        disabled={!day.activate}
                                                        id={`end-day-${day.id}`}
                                                        label="Fin de la journée"
                                                        type="time"
                                                        className={classes.timePicker}
                                                        InputLabelProps={{
                                                            variant: 'outlined',
                                                        }}
                                                        {...getFieldProps(`days.${index}.end`)}
                                                    />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <ButtonNormal>
                                Enregistrer
                            </ButtonNormal>

                        </Form>
                    )}
                </FormHandler>
            )}
        </Container>
    );
};

export default SettingsPage;

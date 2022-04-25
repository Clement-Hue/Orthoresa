import React from 'react';
import {
    MenuItem, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Switch,
    Container, Typography,
} from '@mui/material';
import { DoctorSetting } from 'types';
import * as api from 'api';
import { Theme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { FormHandler, formatServError } from 'utils';
import { Form, FormikHelpers } from 'formik';
import { useAlertSnackbar } from 'components/share/alert-snackbar';
import { useQuery, useQueryClient } from 'react-query';
import { FormButton, LoadingSpinner, TextField } from '#share';

const useStyles = makeStyles((theme: Theme) => ({
    formControl: {
        margin: theme.spacing(3),
        minWidth: 300,
    },
}));

const SettingsPage: React.FC<{}> = () => {
    const classes = useStyles();
    const queryClient = useQueryClient();
    const { alertMessage } = useAlertSnackbar();
    const { data: settings, isLoading } = useQuery('settings', api.getDoctorSetting, {
        staleTime: Infinity,
    });

    const onSubmit = async (data: DoctorSetting, helper: FormikHelpers<DoctorSetting>) => {
        try {
            const response = await api.updateDoctorSetting(data);
            alertMessage('success');
            helper.resetForm({ values: data });
            queryClient.setQueryData('settings', response);
        } catch (err) {
            alertMessage('error', formatServError(err));
        }
    };

    return (
        <Container className="mb-5">
            <Typography variant="h4">
                Paramètres
            </Typography>

            {isLoading || !settings ? <LoadingSpinner /> : (
                <FormHandler initialValues={settings} onSubmit={onSubmit}>
                    {({
                        getFieldProps, values: formValues,
                    }) => (
                        <Form>
                            <TextField
                                id="select-openWeek"
                                select
                                label="Ouverture de la plage de rendez-vous:"
                                className={classes.formControl}
                                name="nbOpenWeek"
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
                                <Table aria-label="Paramètre des horaires">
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
                                                        checked={
                                                            formValues?.days[index].activate
                                                        }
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
                                                        InputLabelProps={{
                                                            variant: 'outlined',
                                                        }}
                                                        name={`days.${index}.start`}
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
                                                        InputLabelProps={{
                                                            variant: 'outlined',
                                                        }}
                                                        name={`days.${index}.startBreak`}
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
                                                        InputLabelProps={{
                                                            variant: 'outlined',
                                                        }}
                                                        name={`days.${index}.endBreak`}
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
                                                        InputLabelProps={{
                                                            variant: 'outlined',
                                                        }}
                                                        name={`days.${index}.end`}
                                                    />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <FormButton color="primary">
                                Enregistrer
                            </FormButton>
                        </Form>
                    )}
                </FormHandler>
            )}
        </Container>
    );
};

export default SettingsPage;

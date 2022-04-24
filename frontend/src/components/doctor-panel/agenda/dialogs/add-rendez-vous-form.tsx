import { FormHandler, Yup } from 'utils';
import { Form } from 'formik';
import {
    DialogActions, DialogContent, FormControlLabel, Switch,
    Autocomplete,
} from '@mui/material';
import * as api from 'api';
import React, { useEffect, useState } from 'react';
import { RendezVous } from 'types';
import RenewField from 'components/doctor-panel/agenda/dialogs/fields/renew-field';
import PeriodField from 'components/doctor-panel/agenda/dialogs/fields/period-field';
import {
    FormButton, FormGlobalError, TextField, CancelButton,
} from '#share';

const schema = Yup.object().shape({
    patient: Yup.object().shape({ label: Yup.string(), id: Yup.number() }).nullable().required(),
    start: Yup.string().required(),
    end: Yup.string().required(),
    comment: Yup.string(),
    confirm: Yup.boolean(),
    renew: Yup.number(),
});

const AddRendezVousForm: React.FC<Props> = ({
    start, end, onSubmit,
    onClose,
}) => {
    const [patientList, setPatientList] = useState<{ label: string, id: number}[]>([]);

    useEffect(() => {
        (async function fetchPatient() {
            const data = await api.getPatients({
                isActive: true,
                sort: [{ by: 'lastname', order: 'asc' }, { by: 'firstname', order: 'asc' }],
            }) ?? [];
            setPatientList(data.map((patient) => ({
                label: `${patient.firstname} ${patient.lastname}`, id: patient.id,
            })));
        }());
    }, []);

    const initValues = {
        patient: null,
        start: start ?? '',
        end: end ?? '',
        comment: '',
        confirm: false,
        renew: '',
    };

    const handleSubmit = async ({
        renew, start: strStart, end: strEnd, patient, ...data
    }: typeof initValues) => {
        let listRenewedRdv: RendezVous[] = [];
        const rdvData = await api.createRdv({
            start: new Date(strStart),
            end: new Date(strEnd),
            patient: (patient as any).id,
            ...data,
        });
        if (renew) {
            listRenewedRdv = await api.renewRdv(rdvData.id, Number(renew));
        }
        onSubmit?.([rdvData, ...listRenewedRdv]);
        onClose?.();
    };

    return (
        <FormHandler validationSchema={schema} initialValues={initValues} onSubmit={handleSubmit}>
            {({
                setFieldValue, getFieldProps, isSubmitting, values,
            }) => (
                <Form>
                    <DialogContent>
                        <FormGlobalError />
                        <Autocomplete
                            data-testid="auto-complete-patient"
                            noOptionsText="Aucun patient trouvé"
                            fullWidth
                            disabled={isSubmitting}
                            options={patientList}
                            value={values.patient}
                            onChange={(event: any, newValue: {label: string, id: number} |
                                    null) => {
                                setFieldValue('patient', newValue);
                            }}
                            id="select-patient"
                            renderInput={(params) => (
                                <TextField
                                    margin="normal"
                                    placeholder="Filtrez la liste"
                                    required
                                    name="patient"
                                    {...params}
                                    label="Choix du patient"
                                />
                            )}
                        />
                        <PeriodField startProps={{ name: 'start' }} endProps={{ name: 'end' }} />
                        <RenewField name="renew" disabled={isSubmitting} />
                        <TextField
                            name="comment"
                            fullWidth
                            type="text"
                            margin="normal"
                            label="Commentaire"
                            multiline
                            rows={4}
                        />
                        <FormControlLabel
                            disabled={isSubmitting}
                            control={
                                <Switch {...getFieldProps('confirm')} />
                            }
                            label="Confirmer le rendez-vous"
                        />
                    </DialogContent>
                    <DialogActions>
                        <CancelButton disabled={isSubmitting} onClick={onClose} />
                        <FormButton>
                            Ajouter
                        </FormButton>
                    </DialogActions>
                </Form>
            )}
        </FormHandler>
    );
};

interface Props {
    start?: string
    end?: string
    onSubmit?: (rdv: RendezVous[]) => void
    onClose?: () => void
}

export default AddRendezVousForm;

import React from 'react';
import { FormHandler, Yup } from 'utils';
import { Form } from 'formik';
import {
    DialogActions, DialogContent,
} from '@mui/material';
import PeriodField from 'components/doctor-panel/Agenda/fields/period-field';
import RenewField from 'components/doctor-panel/Agenda/fields/renew-field';
import { Absence } from 'types';
import * as api from 'api';
import { CancelButton } from 'components/share/button';
import { Button, FormGlobalError, TextField } from '#share';

const schema = Yup.object().shape({
    start: Yup.string().required(),
    end: Yup.string().required(),
    reason: Yup.string(),
    renew: Yup.number(),
});

const AddAbsenceForm: React.FC<Props> = ({
    start, end, onSubmit,
    onCancel,
}) => {
    const initValues = {
        start: start ?? '',
        end: end ?? '',
        reason: '',
        renew: '',
    };

    const handleSubmit = async ({
        reason, renew, start: strStart, end: strEnd,
    }: typeof initValues) => {
        let listRenewedAbs: Absence[] = [];
        const absData = await api.createAbs({
            start: strStart,
            end: strEnd,
            reason,
        });
        if (renew) {
            listRenewedAbs = await api.renewAbs(absData.id, Number(renew));
        }
        onSubmit?.([absData, ...listRenewedAbs]);
    };

    return (
        <FormHandler validationSchema={schema} initialValues={initValues} onSubmit={handleSubmit}>
            {({
                isSubmitting, isValid,
            }) => (
                <Form>
                    <DialogContent>
                        <FormGlobalError />
                        <PeriodField startProps={{ name: 'start' }} endProps={{ name: 'end' }} />
                        <RenewField name="renew" disabled={isSubmitting} />
                        <TextField
                            name="reason"
                            fullWidth
                            type="text"
                            margin="normal"
                            label="Raison"
                        />
                    </DialogContent>
                    <DialogActions>
                        <CancelButton onClick={onCancel} />
                        <Button disabled={!isValid}>
                            Ajouter
                        </Button>
                    </DialogActions>
                </Form>
            )}
        </FormHandler>
    );
};

interface Props {
    start?: string
    end?: string
    onSubmit?: (abs: Absence[]) => void
    onCancel?: () => void
}

export default AddAbsenceForm;

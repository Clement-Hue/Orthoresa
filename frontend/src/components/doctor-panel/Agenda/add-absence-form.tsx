import React from 'react';
import { FormHandler } from 'utils';
import { Form } from 'formik';
import {
    DialogActions, DialogContent,
} from '@mui/material';
import PeriodField from 'components/doctor-panel/Agenda/fields/period-field';
import RenewField from 'components/doctor-panel/Agenda/fields/renew-field';
import { Absence } from 'types';
import { Button, FormGlobalError, TextField } from '#share';

const AddAbsenceForm: React.FC<Props> = ({ start, end }) => {
    const initValues = {
        start,
        end,
        reason: '',
        renew: '',
    };
    const handleSubmit = () => {

    };
    return (
        <FormHandler initialValues={initValues} onSubmit={handleSubmit}>
            {({
                isSubmitting, isValid,
            }) => (
                <Form>
                    <DialogContent>
                        <FormGlobalError />
                        <PeriodField nameStart="start" nameEnd="end" />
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
    onSubmit?: (abs: Absence) => void
}

export default AddAbsenceForm;

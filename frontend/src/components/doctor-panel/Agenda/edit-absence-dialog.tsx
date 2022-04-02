import React from 'react';
import {
    Dialog, DialogActions, DialogContent, DialogTitle,
} from '@mui/material';
import { FormHandler, Yup } from 'utils';
import * as api from 'api';
import { Form } from 'formik';
import PeriodField from 'components/doctor-panel/Agenda/fields/period-field';
import RenewField from 'components/doctor-panel/Agenda/fields/renew-field';
import { CancelButton } from 'components/share/button';
import { Absence } from 'types';
import { Button, FormGlobalError, TextField } from '#share';

const schema = Yup.object().shape({
    start: Yup.string().required(),
    end: Yup.string().required(),
    reason: Yup.string(),
    renew: Yup.number(),
});

const EditAbsenceDialog: React.FC<Props> = ({
    open, onClose, abs, onAbsModified,
}) => {
    const initValues = {
        start: abs.start,
        end: abs.end,
        reason: abs.reason,
        renew: '',
    };

    const handleSubmit = async ({ renew, ...data }: typeof initValues) => {
        let listRenewedAbs: Absence[] = [];
        const absChanged = await api.updateAbs(abs.id, data);
        if (renew) {
            listRenewedAbs = await api.renewAbs(abs.id, Number(renew));
        }
        onAbsModified?.([absChanged, ...listRenewedAbs]);
    };

    return (
        <Dialog
            open={open}
            fullWidth
            maxWidth="sm"
            onClose={onClose}
        >
            <DialogTitle>
                Modifier l'absence
            </DialogTitle>
            <FormHandler
                validationSchema={schema}
                initialValues={initValues}
                onSubmit={handleSubmit}
            >
                <Form>
                    <DialogContent>
                        <FormGlobalError />
                        <PeriodField startProps={{ name: 'start' }} endProps={{ name: 'end' }} />
                        <RenewField name="renew" />
                        <TextField label="Raison" name="reason" fullWidth margin="normal" />
                    </DialogContent>
                    <DialogActions>
                        <CancelButton onClick={onClose} />
                        <Button>
                            Valider
                        </Button>
                    </DialogActions>
                </Form>
            </FormHandler>
        </Dialog>
    );
};

interface Props {
    open: boolean
    onClose: () => void
    abs: Absence
    onAbsModified?: (abs: Absence[]) => void
}

export default EditAbsenceDialog;

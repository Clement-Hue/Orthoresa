import React from 'react';
import {
    Dialog, DialogActions, DialogContent, DialogTitle,
} from '@mui/material';
import { FormHandler, Yup } from 'utils';
import * as api from 'api';
import { Form } from 'formik';
import PeriodField from 'components/doctor-panel/agenda/dialogs/fields/period-field';
import RenewField from 'components/doctor-panel/agenda/dialogs/fields/renew-field';
import { Absence } from 'types';
import moment from 'moment';
import {
    FormButton, FormGlobalError, TextField, CancelButton, Button,
} from '#share';

const schema = Yup.object().shape({
    start: Yup.string().required(),
    end: Yup.string().required(),
    reason: Yup.string(),
    renew: Yup.number(),
});

const EditAbsenceDialog: React.FC<Props> = ({
    open, onClose, abs, onAbsUpdated, onAbsDeleted,
}) => {
    const initValues = {
        start: moment(abs.start).format('YYYY-MM-DDTHH:mm'),
        end: moment(abs.end).format('YYYY-MM-DDTHH:mm'),
        reason: abs.reason,
        renew: '',
    };

    const handleDelete = async () => {
        await api.deleteAbs(abs.id);
        onAbsDeleted?.(abs.id);
        onClose?.();
    };

    const handleSubmit = async ({
        renew, end, start, reason,
    }: typeof initValues) => {
        let listRenewedAbs: Absence[] = [];
        const absChanged = await api.updateAbs(abs.id, {
            start: new Date(start), end: new Date(end), reason,
        });
        if (renew) {
            listRenewedAbs = await api.renewAbs(abs.id, Number(renew));
        }
        onAbsUpdated?.(absChanged, listRenewedAbs);
        onClose?.();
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
                {({ isSubmitting }) => (
                    <Form>
                        <DialogContent>
                            <FormGlobalError />
                            <PeriodField startProps={{ name: 'start' }} endProps={{ name: 'end' }} />
                            <RenewField name="renew" />
                            <TextField label="Raison" name="reason" fullWidth margin="normal" />
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleDelete} variant="contained" disabled={isSubmitting} sx={{ mr: 'auto' }} color="error"> Supprimer </Button>
                            <CancelButton disabled={isSubmitting} onClick={onClose} />
                            <FormButton>
                                Valider
                            </FormButton>
                        </DialogActions>
                    </Form>
                )}
            </FormHandler>
        </Dialog>
    );
};

interface Props {
    open: boolean
    onClose: () => void
    abs: Absence
    onAbsUpdated?: (updatedAbs: Absence, renewedAbs: Absence[]) => void
    onAbsDeleted?: (id: number) => void
}

export default EditAbsenceDialog;

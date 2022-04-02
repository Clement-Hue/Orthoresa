import React, { useState } from 'react';
import {
    Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Switch,
    TextField as MuiTextField, InputAdornment,
} from '@mui/material';
import { FormHandler, messages, Yup } from 'utils';
import { Form } from 'formik';
import * as api from 'api';
import PeriodField from 'components/doctor-panel/Agenda/fields/period-field';
import RenewField from 'components/doctor-panel/Agenda/fields/renew-field';
import { RendezVous } from 'types';
import { Warning } from '@mui/icons-material';
import { CancelButton } from 'components/share/button';
import { Button, FormGlobalError, TextField } from '#share';

const schema = Yup.object().shape({
    start: Yup.string().required(),
    end: Yup.string().required(),
    confirm: Yup.boolean(),
    comment: Yup.string(),
    renew: Yup.number(),
    reason: Yup.string(),
});

const EditRendezVousDialog: React.FC<Props> = ({
    onClose, open, rdv,
    onRdvModified,
}) => {
    const [showReason, setShowReason] = useState(false);
    const initValues = {
        start: rdv.start,
        end: rdv.end,
        comment: rdv.comment,
        confirm: rdv.confirm,
        renew: '',
        reason: '',
    };

    const handleSubmit = async ({ renew, ...data }: typeof initValues) => {
        let listRenewedRdv: RendezVous[] = [];
        const rdvChanged = await api.updateRdv(rdv.id, data);
        if (renew) {
            listRenewedRdv = await api.renewRdv(rdvChanged.id, Number(renew));
        }
        onRdvModified?.([rdvChanged, ...listRenewedRdv]);
    };

    const validate = ({ reason }: typeof initValues) => {
        const err : any = {};
        if (showReason && !reason) err.reason = messages.REQUIRED;
        return err;
    };

    return (
        <Dialog
            open={open}
            fullWidth
            maxWidth="sm"
            onClose={onClose}
        >
            <DialogTitle>
                Modifier le rendez-vous
            </DialogTitle>
            <FormHandler
                validate={validate}
                validationSchema={schema}
                initialValues={initValues}
                onSubmit={handleSubmit}
            >
                {({
                    getFieldProps, isSubmitting, setFieldValue, isValid,
                }) => (
                    <Form>
                        <DialogContent>
                            <MuiTextField fullWidth defaultValue={rdv.patient.pseudo} label="Choix du patient" disabled />
                            <FormGlobalError />
                            <PeriodField
                                startProps={{
                                    name: 'start',
                                    onChange: (e) => {
                                        setFieldValue('start', e.target.value);
                                        if (rdv.confirm && initValues.start !== e.target.value) {
                                            setShowReason(true);
                                        } else {
                                            setShowReason(false);
                                        }
                                    },
                                }}
                                endProps={{ name: 'end' }}
                            />
                            {showReason && (
                                <TextField
                                    required
                                    name="reason"
                                    fullWidth
                                    type="text"
                                    margin="normal"
                                    multiline
                                    placeholder="Entrez la raison du changement de date / horaire du rendez-vous"
                                    helperText="Un email sera envoyé au patient avec la raison en justificatif"
                                    label="Raison du changement de date / horaire"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Warning color="warning" />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            )}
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
                            {!rdv.confirm && (
                                <FormControlLabel
                                    disabled={isSubmitting}
                                    control={
                                        <Switch {...getFieldProps('confirm')} />
                                    }
                                    label="Confirmer le rendez-vous"
                                />
                            )}
                        </DialogContent>
                        <DialogActions>
                            <CancelButton onClick={onClose} />
                            <Button>
                                Valider
                            </Button>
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
    rdv: RendezVous
    onRdvModified?: (rdv: RendezVous[]) => void
}

export default EditRendezVousDialog;

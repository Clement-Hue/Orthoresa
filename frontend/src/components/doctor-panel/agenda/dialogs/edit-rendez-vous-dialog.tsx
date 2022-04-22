import React, { useState } from 'react';
import {
    Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Switch,
    TextField as MuiTextField, InputAdornment,
} from '@mui/material';
import { FormHandler, Yup } from 'utils';
import { Form } from 'formik';
import * as api from 'api';
import PeriodField from 'components/doctor-panel/agenda/dialogs/fields/period-field';
import RenewField from 'components/doctor-panel/agenda/dialogs/fields/renew-field';
import { RendezVous } from 'types';
import { Warning } from '@mui/icons-material';
import moment from 'moment';
import { useAppDispatch } from 'store';
import {
    FormButton, Button, FormGlobalError, TextField, CancelButton, ConfirmDialog,
} from '#share';
import { updateRdv, deleteRdv as deleteRdvAction } from '#actions/counter';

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
    onRdvUpdated, onRdvDeleted,
}) => {
    const [showConfirmDeletion, setShowConfirmDeletion] = useState(false);
    const [deletionReason, setDeletionReason] = useState('');
    const dispatch = useAppDispatch();
    const initValues = {
        start: moment(rdv.start).format('YYYY-MM-DDTHH:mm'),
        end: moment(rdv.end).format('YYYY-MM-DDTHH:mm'),
        comment: rdv.comment,
        confirm: rdv.confirm,
        renew: '',
        reason: '',
    };

    const handleSubmit = async ({
        renew, start, end, confirm, ...data
    }: typeof initValues) => {
        let listRenewedRdv: RendezVous[] = [];
        const rdvChanged = await api.updateRdv(rdv.id, {
            start: new Date(start),
            end: new Date(end),
            confirm,
            ...data,
        });
        if (renew) {
            listRenewedRdv = await api.renewRdv(rdvChanged.id, Number(renew));
        }
        onRdvUpdated?.(rdvChanged, listRenewedRdv);
        dispatch(updateRdv(rdvChanged));
        onClose?.();
    };

    const deleteRdv = async (reason = '') => {
        await api.deleteRdv(rdv.id, reason);
        onRdvDeleted?.(rdv.id);
        dispatch(deleteRdvAction(rdv));
        onClose?.();
    };

    const handleDelete = async () => {
        if (rdv.confirm) {
            setShowConfirmDeletion(true);
        } else {
            await deleteRdv();
        }
    };

    const handleCloseConfirmDialog = () => setShowConfirmDeletion(false);
    const handleConfirmDeletion = async () => {
        await deleteRdv(deletionReason);
    };

    return (
        <>
            <ConfirmDialog
                show={showConfirmDeletion}
                title="Ëtes-vous sûr de vouloir supprimer ce rendez-vous ?"
                buttonText="Supprimer"
                handleConfirm={handleConfirmDeletion}
                handleClose={handleCloseConfirmDialog}
            >
                <MuiTextField
                    sx={{ my: 2 }}
                    fullWidth
                    type="text"
                    helperText="La raison de l'annulation sera envoyé au patient par mail"
                    value={deletionReason}
                    onChange={(e) => setDeletionReason(e.target.value)}
                    label="Raison de l'annulation du rendez-vous"
                />
            </ConfirmDialog>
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
                    validationSchema={schema}
                    initialValues={initValues}
                    onSubmit={handleSubmit}
                >
                    {({
                        getFieldProps, isSubmitting, setFieldValue, values,
                    }) => (
                        <Form>
                            <DialogContent>
                                <FormGlobalError />
                                <MuiTextField
                                    fullWidth
                                    defaultValue={`${rdv.patient.firstname} ${rdv.patient.lastname}`}
                                    label="Choix du patient"
                                    disabled
                                />
                                <PeriodField
                                    startProps={{ name: 'start' }}
                                    endProps={{ name: 'end' }}
                                />
                                {rdv.confirm && initValues.start !== values.start && (
                                    <TextField
                                        name="reason"
                                        fullWidth
                                        type="text"
                                        margin="normal"
                                        multiline
                                        placeholder="Entrez la raison du changement de date / horaire du rendez-vous"
                                        helperText="La raison du changement de date / horaire sera envoyé au patient par mail"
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
        </>
    );
};

interface Props {
    open: boolean
    onClose: () => void
    rdv: RendezVous
    onRdvUpdated?: (updatedRdv: RendezVous, renewedRdv: RendezVous[]) => void
    onRdvDeleted?: (id: number) => void
}

export default EditRendezVousDialog;

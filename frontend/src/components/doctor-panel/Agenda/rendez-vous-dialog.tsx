import {
    Dialog, DialogActions,
    DialogContent,
    MenuItem,
} from '@mui/material';
import React from 'react';
import { EMAIL_ALERTE } from 'helper';
import { Patient } from 'types';
import { FormHandler } from 'utils';
import { Form } from 'formik';
import { Button, TextField } from '#share';

const initValues = {
    patient: 0,
    start: '',
    end: '',
    comment: '',
    confirm: false,
};

const RendezVousDialog: React.FC<Props> = ({ open, onClose }) => {
    const patientList: Patient[] = [];
    const handleSubmit = () => {

    };
    return (
        <Dialog
            open={open}
            fullWidth
            maxWidth="sm"
            onClose={onClose}
        >
            <FormHandler initialValues={initValues} onSubmit={handleSubmit}>
                <Form>
                    <DialogContent>
                        {patientList && (
                            <TextField
                                required
                                fullWidth
                                id="select-patient"
                                select
                                name="patient"
                                label="Choix du Patient"
                            >
                                {patientList.map((pat) => (
                                    <MenuItem value={pat.id} key={pat.id}>
                                        {pat.pseudo}
                                    </MenuItem>
                                ))}
                            </TextField>
                        )}
                        <TextField
                            required
                            sx={{ width: '50%' }}
                            name="start"
                            type="datetime-local"
                            label="Date et heure de début"
                        />
                        <TextField
                            required
                            sx={{ width: '50%' }}
                            name="end"
                            type="datetime-local"
                            label="Date et heure de fin"
                        />
                        <TextField
                            name="comment"
                            fullWidth
                            type="text"
                            label="Commentaire"
                            multiline
                            rows={4}
                        />
                    </DialogContent>
                    <DialogActions>
                        <div className="col text-muted">{EMAIL_ALERTE}</div>
                        <Button>
                            Créer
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
}

export default RendezVousDialog;

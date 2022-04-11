import React, { useState } from 'react';
import {
    Dialog, DialogActions, DialogContent, DialogTitle, Fab, InputAdornment, lighten,
} from '@mui/material';
import {
    Face, Mail, Person, PersonAdd, Phone,
} from '@mui/icons-material';
import { FormHandler, Yup } from 'utils';
import { Form } from 'formik';
import * as api from 'api';
import { Patient } from 'types';
import {
    Tooltip, FormButton, TextField, FormGlobalError, CancelButton,
} from '#share';

const schema = Yup.object().shape({
    firstname: Yup.string().required(),
    lastname: Yup.string().required(),
    email: Yup.string().required().email(),
    phoneNumber: Yup.string(),
});

const initValues = {
    email: '',
    firstname: '',
    lastname: '',
    phoneNumber: '',
};

const CreatePatientDialog: React.FC<Props> = ({
    onCreatedPatient,
}) => {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const onSubmit = async (data: typeof initValues) => {
        const patient = await api.createPatient(data);
        onCreatedPatient(patient);
        handleClose();
    };
    return (
        <>
            <Fab
                sx={{ mb: 2, zIndex: 0 }}
                color="secondary"
                variant="extended"
                onClick={() => setShow(true)}
                aria-label="Ajouter un patient"
            >
                <PersonAdd />
            </Fab>
            <Dialog
                open={show}
                fullWidth
                maxWidth="sm"
                onClose={handleClose}
                aria-labelledby="ajout-patient-title"
                PaperProps={{
                    sx: (theme) => ({
                        borderRadius: 10,
                        borderWidth: 15,
                        borderColor: theme.palette.primary.light,
                        borderStyle: 'solid',
                        backgroundColor: lighten(theme.palette.primary.main, 0.9),
                    }),
                }}
            >
                <DialogTitle id="ajout-patient-title">
                    <Face sx={{ mr: 1 }} fontSize="large" />
                    Ajouter un Patient
                </DialogTitle>
                <FormHandler
                    initialValues={initValues}
                    onSubmit={onSubmit}
                    validationSchema={schema}
                >
                    {({ isSubmitting }) => (
                        <Form>
                            <DialogContent>
                                <FormGlobalError />
                                <TextField
                                    required
                                    sx={{ width: '50%' }}
                                    label="Nom"
                                    name="lastname"
                                    placeholder="Entrez le nom du patient"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Person />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                                <TextField
                                    required
                                    sx={{ width: '50%' }}
                                    label="Prénom"
                                    name="firstname"
                                    placeholder="Entrez le prénom du patient"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Person />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                                <TextField
                                    fullWidth
                                    required
                                    label="Adresse email"
                                    name="email"
                                    type="email"
                                    placeholder="Entrez l'adresse email du patient"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Mail />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                                <TextField
                                    fullWidth
                                    label="Numéro de téléphone"
                                    type="tel"
                                    name="phoneNumber"
                                    placeholder="Entrez le numéro de téléphone du patient"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Phone />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </DialogContent>
                            <DialogActions>
                                <CancelButton disabled={isSubmitting} onClick={handleClose} />
                                <Tooltip title="Le Patient recevra un mot de passe aléatoire par mail">
                                    <span>
                                        <FormButton>
                                            Ajouter
                                        </FormButton>
                                    </span>
                                </Tooltip>
                            </DialogActions>
                        </Form>
                    )}
                </FormHandler>
            </Dialog>
        </>
    );
};

interface Props {
    onCreatedPatient:(p: Patient) => void,
}

export default CreatePatientDialog;

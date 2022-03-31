import React, { useState } from 'react';
import { makeStyles } from '@mui/styles';
import {
    Dialog, DialogActions, DialogContent, DialogTitle, Fab, InputAdornment, lighten,
} from '@mui/material';
import {
    Face, Mail, Person, PersonAdd, Phone,
} from '@mui/icons-material';
import { EMAIL_ALERTE } from 'helper';
import { FormHandler, Yup } from 'utils';
import { Form } from 'formik';
import * as api from 'api';
import { Patient } from 'types';
import {
    Tooltip, Button, TextField, FormGlobalError,
} from '#share';

const useStyles = makeStyles((theme) => ({
    dialogPaper: {
        backgroundColor: lighten(theme.palette.primary.main, 0.9),
        borderStyle: 'solid',
        borderWidth: 15,
        borderColor: theme.palette.primary.light,
        borderRadius: 30,
    },
}));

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
    const classes = useStyles();
    const handleClose = () => setShow(false);
    const onSubmit = async (data: typeof initValues) => {
        const patient = await api.createPatient(data);
        onCreatedPatient(patient);
        handleClose();
    };
    return (
        <>
            <Fab sx={{ mb: 2 }} color="secondary" variant="extended" onClick={() => setShow(true)} aria-label="Ajouter un patient">
                <PersonAdd />
            </Fab>
            <Dialog
                open={show}
                fullWidth
                maxWidth="sm"
                onClose={handleClose}
                aria-labelledby="ajout-patient-title"
                PaperProps={{
                    className: classes.dialogPaper,
                }}
            >
                <DialogTitle id="ajout-patient-title">
                    <Face fontSize="large" />
                    Ajouter un Patient
                </DialogTitle>
                <FormHandler
                    initialValues={initValues}
                    onSubmit={onSubmit}
                    validationSchema={schema}
                >
                    <Form>
                        <DialogContent />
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
                        <DialogActions>
                            <div className="col text-muted">{EMAIL_ALERTE}</div>
                            <Tooltip title="Le Patient recevra un mot de passe aléatoire">
                                <span>
                                    <Button>
                                        Ajouter
                                    </Button>
                                </span>
                            </Tooltip>
                        </DialogActions>
                    </Form>
                </FormHandler>
            </Dialog>
        </>
    );
};

interface Props {
    onCreatedPatient:(p: Patient) => void,
}

export default CreatePatientDialog;

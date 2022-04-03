import React from 'react';
import { InputAdornment } from '@mui/material';
import { Form, FormikHelpers } from 'formik';
import { Lock } from '@mui/icons-material';
import * as api from 'api';
import { useAlertSnackbar } from 'components/share/alert-snackbar';
import { FormHandler, messages } from 'utils';
import { Yup } from 'utils/validations';
import { FormButton, TextField, FormGlobalError } from '#share';

const initValues = {
    oldPassword: '',
    password: '',
    confirmPassword: '',
};

const schema = Yup.object().shape({
    oldPassword: Yup.string().required(),
    password: Yup.string().required(),
    confirmPassword: Yup.string().required().match('password', messages.PASSWORD_MISMATCH),
});

const ChangePassword: React.FC = () => {
    const { alertMessage } = useAlertSnackbar();
    const onSubmit = async (
        { oldPassword, password }: typeof initValues,
        formikHelpers: FormikHelpers<any>,
    ) => {
        await api.changePassword({ oldPassword, password });
        alertMessage('success');
        formikHelpers.resetForm();
    };

    return (
        <FormHandler
            initialValues={initValues}
            validationSchema={schema}
            onSubmit={onSubmit}
        >
            <Form>
                <FormGlobalError />
                <TextField
                    fullWidth
                    required
                    type="password"
                    name="oldPassword"
                    label="Mot de passe actuel"
                    placeholder="Entrez votre mot de passe actuel"
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Lock />
                            </InputAdornment>
                        ),
                    }}
                />
                <TextField
                    fullWidth
                    required
                    type="password"
                    name="password"
                    label="Nouveau mot de passe"
                    placeholder="Entrez votre nouveau mot de passe"
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Lock />
                            </InputAdornment>
                        ),
                    }}
                />
                <TextField
                    fullWidth
                    required
                    type="password"
                    name="confirmPassword"
                    label="Confirmez votre nouveau mot de passe"
                    placeholder="Confirmez votre nouveau mot de passe"
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Lock />
                            </InputAdornment>
                        ),
                    }}
                />

                <div>
                    <FormButton>
                        Enregistrer
                    </FormButton>
                </div>
            </Form>
        </FormHandler>
    );
};

export default ChangePassword;

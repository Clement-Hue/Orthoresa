import React, { useState } from 'react';
import {
    Container, InputAdornment, Typography,
} from '@mui/material';
import * as api from 'api';
import { FormHandler, messages, Yup } from 'utils';
import { Form } from 'formik';
import { Lock } from '@mui/icons-material';
import { useParams } from 'react-router-dom';
import { FormButton, FormGlobalError, TextField } from '#share';

const initValues = {
    password: '',
    confirmPassword: '',
};

const schema = Yup.object().shape({
    password: Yup.string().required(),
    confirmPassword: Yup.string().required().match('password', messages.PASSWORD_MISMATCH),
});

const ResetPasswordPage: React.FC<{}> = () => {
    const { token } = useParams();
    const [success, setSuccess] = useState(false);
    const handleSubmit = async ({ password }: typeof initValues) => {
        if (!token) return;
        await api.resetPassword({ password, token });
        setSuccess(true);
    };
    return success ? (
        <Container maxWidth="xs">
            Votre mot de passe a bien été changé, vous pouvez à présent vous connecter
        </Container>
    ) : (
        <Container maxWidth="xs">
            <Typography variant="h6"> Changement de mot de passe  </Typography>
            <FormHandler
                validationSchema={schema}
                initialValues={initValues}
                onSubmit={handleSubmit}
            >
                <Form>
                    <FormGlobalError />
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
                        placeholder="Entrez votre nouveau mot de passe"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Lock />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <FormButton>
                        Valider
                    </FormButton>
                </Form>
            </FormHandler>
        </Container>
    );
};

export default ResetPasswordPage;

import React, { useState } from 'react';
import { InputAdornment, withStyles } from '@material-ui/core';
import { Form, FormikHelpers } from 'formik';
import { Lock } from '@material-ui/icons';
import { FormHandler, messages } from '#utils';
import { ButtonNormal, Feedback } from '#share';
import * as api from '#api';
import { Yup } from '#utils/validations';
import { TextField } from '#components/share';

const styles = () => ({
    form: {
        maxWidth: '60%',
    },
});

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

const ChangePassword: React.FC<Props> = ({
    classes,
}) => {
    const [success, setSuccess] = useState(false);

    const handleCloseAlert = (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => {
        if (reason === 'clickaway') return;
        setSuccess(false);
    };

    const onSubmit = async ({ oldPassword, password }: typeof initValues,
        formikHelpers: FormikHelpers<any>) => {
        await api.changePassword({ oldPassword, password });
        setSuccess(true);
        formikHelpers.resetForm();
    };

    return (
        <>
            <Feedback
                show={success}
                handleClose={handleCloseAlert}
            />
            <FormHandler
                initialValues={initValues}
                validationSchema={schema}
                onSubmit={onSubmit}
            >
                <Form>
                    <TextField
                        fullWidth
                        className={classes.form}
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
                        className={classes.form}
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
                        className={classes.form}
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
                        <ButtonNormal>
                                Enregistrer
                        </ButtonNormal>
                    </div>
                </Form>
            </FormHandler>
        </>
    );
};

interface Props {
    classes: {[key:string]: string}
}

export default withStyles(styles)(ChangePassword);

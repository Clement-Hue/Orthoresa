import React, { useState } from 'react';
import { InputAdornment, withStyles } from '@material-ui/core';
import { Formik, Form, FormikHelpers } from 'formik';
import { Lock } from '@material-ui/icons';
import { ButtonNormal, Feedback } from '#share';
import * as api from '#api';
import { messages, Yup } from '#utils/validations';
import { formatServError } from '#helpers';
import { InputField } from '#components/share/Input';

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

const validate = ({ password, confirmPassword }: typeof initValues) => {
    const err: {password?: string, confirmPassword?: string} = {};
    if (password && confirmPassword && password !== confirmPassword) {
        err.password = messages.PASSWORD_MISMATCH;
        err.confirmPassword = messages.PASSWORD_MISMATCH;
    }
    return err;
};

const schema = Yup.object().shape({
    oldPassword: Yup.string().required(),
    password: Yup.string().required(),
    confirmPassword: Yup.string().required(),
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
        try {
            await api.changePassword({ oldPassword, password });
            setSuccess(true);
            formikHelpers.resetForm();
        } catch (err) {
            formikHelpers.setErrors(formatServError(err));
        }
    };

    return (
        <>
            <Feedback
                show={success}
                handleClose={handleCloseAlert}
            />
            <Formik
                initialValues={initValues}
                validateOnChange={false}
                validate={validate}
                validationSchema={schema}
                onSubmit={onSubmit}
            >
                {() => (
                    <Form>
                        <InputField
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
                        <InputField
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
                        <InputField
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
                )}
            </Formik>
        </>
    );
};

interface Props {
    classes: {[key:string]: string}
}

export default withStyles(styles)(ChangePassword);

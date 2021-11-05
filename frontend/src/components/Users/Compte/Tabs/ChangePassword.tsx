import React, { useState } from 'react';
import { withStyles } from '@material-ui/core';
import { useFormik } from 'formik';
import { PasswordForm, ButtonNormal, Feedback } from '#share';
import { PasswordField } from '#types';
import * as api from '#api';
import { formatServError, validateUser } from '#helpers';

const styles = () => ({
    form: {
        maxWidth: '60%',
    },
});

const ChangePassword: React.FC<Props> = ({
    classes,
}) => {
    const [success, setSuccess] = useState(false);

    const handleCloseAlert = (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => {
        if (reason === 'clickaway') return;
        setSuccess(false);
    };

    const formik = useFormik({
        initialValues: {
            oldPassword: '',
            password: '',
            confirmPassword: '',
        },
        validateOnChange: false,
        validate({ oldPassword, password, confirmPassword }) {
            const { err } = validateUser({ password, confirmPassword, oldPassword });
            return err ?? {};
        },
        onSubmit: async ({ oldPassword, password }, formikHelpers) => {
            try {
                await api.changePassword({ oldPassword, password });
                setSuccess(true);
            } catch (err) {
                formikHelpers.setErrors(formatServError(err));
            }
        },
    });

    return (
        <form noValidate onSubmit={formik.handleSubmit}>
            <Feedback
                show={success}
                handleClose={handleCloseAlert}
            />
            <PasswordForm
                classes={classes.form}
                errors={formik.errors}
                handleInputChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                touched={formik.touched}
                values={formik.values}
                fields={[
                    PasswordField.CONFIRM_PASSWORD, PasswordField.OLD_PASSWORD,
                    PasswordField.PASSWORD,
                ]}
            />
            <div>
                <ButtonNormal>
                Enregistrer
                </ButtonNormal>
            </div>
        </form>
    );
};

interface Props {
    classes: {[key:string]: string}
}

export default withStyles(styles)(ChangePassword);

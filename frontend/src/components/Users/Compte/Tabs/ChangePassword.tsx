import React from 'react';
import { withStyles } from '@material-ui/core';
import { PasswordForm, ButtonNormal, Feedback } from '#share';
import { ChangeEvent, PasswordField } from '#types';

const styles = () => ({
    form: {
        maxWidth: '60%',
    },
});


const ChangePassword: React.FC<Props> = ({
    handleChangePassword, errors, handleInputChange, classes, successMessage = false,
    handleCloseAlert,
}) => (
    <form noValidate onSubmit={handleChangePassword}>
        <Feedback
            show={successMessage}
            handleClose={handleCloseAlert}
        />
        <PasswordForm
            classes={classes.form}
            errors={errors}
            handleInputChange={handleInputChange}
            fields={[
                PasswordField.CONFIRM_PASSWORD, PasswordField.OLD_PASSWORD, PasswordField.PASSWORD,
            ]}
        />
        <div>
            <ButtonNormal>
                Enregistrer
            </ButtonNormal>
        </div>
    </form>
);

interface Props {
    handleChangePassword: (event: React.FormEvent<HTMLFormElement>) => void,
    handleInputChange: (event: ChangeEvent) => void,
    handleCloseAlert: (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => void,
    successMessage?: boolean,
    errors?: { [key:string]: string | undefined},
    classes: {[key:string]: string},
}

export default withStyles(styles)(ChangePassword);

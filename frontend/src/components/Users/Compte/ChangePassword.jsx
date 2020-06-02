import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import { ButtonNormal } from '#components/share/Buttons';
import { PasswordForm } from '#components/share';

const styles = () => ({
    form: {
        maxWidth: '60%',
    },
});


function ChangePassword(props) {
    const {
        classes, handleChangePassword, errorIndicator, handleInputChange,
    } = props;
    return (
        <>
            <PasswordForm
                classes={classes}
                errorIndicator={errorIndicator}
                handleInputChange={handleInputChange}
                fields={['oldPassword', 'newPassword', 'confirmPassword']}
            />

            <ButtonNormal onClick={handleChangePassword}>
                Enregistrer
            </ButtonNormal>
        </>
    );
}

ChangePassword.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    handleChangePassword: PropTypes.func.isRequired,
    handleInputChange: PropTypes.func.isRequired,
    errorIndicator: PropTypes.objectOf(PropTypes.bool),
};

ChangePassword.defaultProps = {
    errorIndicator: {},
};

export default withStyles(styles)(ChangePassword);

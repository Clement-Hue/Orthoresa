import React from 'react';
import PropTypes from 'prop-types';
import {
    FormControl,
    Input,
    InputLabel,
    InputAdornment,
} from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { Lock } from '@material-ui/icons';


function PasswordForm(props) {
    const {
        classes, errorIndicator, handleInputChange, fields, errors,
    } = props;
    return (
        <form className={classes.form} noValidate>
            {errors.map((error) => (
                <Alert severity="error" variant="filled" key={error}>{error}</Alert>
            ))}
            {fields.includes('oldPassword') && (
                <FormControl fullWidth margin="dense" error={errorIndicator.old_password}>
                    <InputLabel htmlFor="password-input">Mot de passe actuel</InputLabel>
                    <Input
                        name="oldPassword"
                        placeholder="Entrez votre mot de passe actuel"
                        type="password"
                        id="password-input"
                        onChange={handleInputChange}
                        startAdornment={(
                            <InputAdornment position="start">
                                <Lock />
                            </InputAdornment>
                        )}
                    />
                </FormControl>
            )}
            {fields.includes('newPassword') && (
                <FormControl fullWidth margin="dense" error={errorIndicator.new_password}>
                    <InputLabel htmlFor="new-password-input">Nouveau mot de passe</InputLabel>
                    <Input
                        name="newPassword"
                        placeholder="Entrez votre nouveau mot de passe"
                        type="password"
                        id="new-password-input"
                        onChange={handleInputChange}
                        startAdornment={(
                            <InputAdornment position="start">
                                <Lock />
                            </InputAdornment>
                        )}
                    />
                </FormControl>
            )}
            {fields.includes('confirmPassword') && (
                <FormControl fullWidth margin="dense" error={errorIndicator.new_password}>
                    <InputLabel htmlFor="confirm-password-input">
                    Confirmez le nouveau mot de passe
                    </InputLabel>
                    <Input
                        name="confirmPassword"
                        placeholder="Confirmez votre nouveau mot de passe"
                        type="password"
                        id="confirm-password-input"
                        onChange={handleInputChange}
                        startAdornment={(
                            <InputAdornment position="start">
                                <Lock />
                            </InputAdornment>
                        )}
                    />
                </FormControl>
            )}
        </form>
    );
}

PasswordForm.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string),
    handleInputChange: PropTypes.func.isRequired,
    errorIndicator: PropTypes.objectOf(PropTypes.bool),
    fields: PropTypes.arrayOf(PropTypes.string).isRequired,
    errors: PropTypes.arrayOf(PropTypes.string),
};

PasswordForm.defaultProps = {
    errorIndicator: {},
    classes: {},
    errors: [],
};

export default PasswordForm;

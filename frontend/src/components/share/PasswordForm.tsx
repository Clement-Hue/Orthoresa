import React from 'react';
import {
    InputAdornment, TextField,
} from '@material-ui/core';
import { Lock } from '@material-ui/icons';
import { ChangeEvent, PasswordField, ErrorUser } from '#types';

const PasswordForm: React.FC<Props> = ({
    values = { oldPassword: '', password: '', confirmPassword: '' }, handleInputChange, fields, errors, classes,
    handleBlur = () => {}, touched = { oldPassword: true, password: true, confirmPassword: true },
}) => (
    <>
        {fields.includes(PasswordField.OLD_PASSWORD) && (
            <TextField
                fullWidth
                className={classes}
                margin="dense"
                type="password"
                id="oldPassword-input"
                label="Mot de passe actuel"
                name={PasswordField.OLD_PASSWORD}
                error={touched.oldPassword && !!errors?.oldPassword}
                placeholder="Entrez votre mot de passe actuel"
                onChange={handleInputChange}
                helperText={touched.oldPassword && errors?.oldPassword}
                onBlur={handleBlur}
                value={values.oldPassword}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Lock />
                        </InputAdornment>
                    ),
                }}
            />
        )}
        {fields.includes(PasswordField.PASSWORD) && (
            <TextField
                fullWidth
                className={classes}
                margin="dense"
                type="password"
                id="password-input"
                label="Nouveau mot de passe"
                name={PasswordField.PASSWORD}
                error={touched.password && !!errors?.password}
                placeholder="Entrez votre nouveau mot de passe"
                onChange={handleInputChange}
                helperText={touched.password && errors?.password}
                onBlur={handleBlur}
                value={values.password}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Lock />
                        </InputAdornment>
                    ),
                }}
            />
        )}
        {fields.includes(PasswordField.CONFIRM_PASSWORD) && (
            <TextField
                fullWidth
                className={classes}
                margin="dense"
                type="password"
                id="confirm-password-input"
                label="Confirmez votre nouveau mot de passe"
                name={PasswordField.CONFIRM_PASSWORD}
                error={touched.confirmPassword && !!errors?.confirmPassword}
                placeholder="Confirmez votre nouveau mot de passe"
                onChange={handleInputChange}
                helperText={touched.confirmPassword && errors?.confirmPassword}
                onBlur={handleBlur}
                value={values.confirmPassword}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Lock />
                        </InputAdornment>
                    ),
                }}
            />
        )}
    </>
);

interface Props {
    handleInputChange: (e: ChangeEvent) => void,
    handleBlur?: (e: any) => void,
    errors?: ErrorUser | null,
    fields: Array<PasswordField>,
    classes?: string,
    touched?: {oldPassword?: any, password?: any, confirmPassword?: any}
    values?: {oldPassword: string, password: string, confirmPassword: string}
}

export default PasswordForm;

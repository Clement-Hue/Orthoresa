import React from 'react';
import {
    InputAdornment, TextField,
} from '@material-ui/core';
import { Lock } from '@material-ui/icons';
import { ChangeEvent, PasswordField } from '#types';


const PasswordForm: React.FC<Props> = ({
    handleInputChange, fields, errors, classes,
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
                error={!!errors?.oldPassword}
                placeholder="Entrez votre mot de passe actuel"
                onChange={handleInputChange}
                helperText={errors?.oldPassword}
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
                error={!!errors?.password}
                placeholder="Entrez votre nouveau mot de passe"
                onChange={handleInputChange}
                helperText={errors?.password}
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
                error={!!errors?.password}
                placeholder="Confirmez votre nouveau mot de passe"
                onChange={handleInputChange}
                helperText={errors?.password}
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
    errors?: { [key:string]: string | undefined},
    fields: Array<PasswordField>,
    classes?: string,
}


export default PasswordForm;

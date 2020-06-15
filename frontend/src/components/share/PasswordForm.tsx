import React from 'react';
import {
    FormControl, Input, InputLabel, InputAdornment,
} from '@material-ui/core';
import { Lock } from '@material-ui/icons';
import ShowErrors from './ShowErrors';
import { ChangeEvent, PasswordField } from '#interfaces';


const PasswordForm: React.FC<Props> = ({
    classes, handleInputChange, fields, errors,
}) => (
    <form className={classes?.form} noValidate>
        <ShowErrors errors={errors} />
        {fields.includes(PasswordField.OLD_PASSWORD) && (
            <FormControl fullWidth margin="dense" error={!!errors?.oldPassword}>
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
        {fields.includes(PasswordField.NEW_PASSWORD) && (
            <FormControl fullWidth margin="dense" error={!!errors?.newPassword}>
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
        {fields.includes(PasswordField.CONFIRM_PASSWORD) && (
            <FormControl fullWidth margin="dense" error={!!errors?.newPassword}>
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


interface Props {
    classes?: { [key: string]: string},
    errors?: { [key:string]: string | undefined},
    fields: Array<PasswordField>,
    handleInputChange: (e: ChangeEvent) => void,
}


export default PasswordForm;

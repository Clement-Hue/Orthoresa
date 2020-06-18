import React from 'react';
import { InputAdornment, TextField, MenuItem } from '@material-ui/core';
import {
    Mail, Person, Phone, Lock,
} from '@material-ui/icons';
import { withStyles } from '@material-ui/core/styles';
import { ErrorUser, ChangeEvent, UserField } from '#types';

const styles = () => ({
    input: {
        width: '50%',
    },
});

const UserForm: React.FC<Props> = ({
    classes, errors, handleInputChange, fields,
    orthoId, listeOrtho,
}) => (
    <>
        {fields.includes(UserField.ORTHO) && (
            <TextField
                fullWidth
                id="select-ortho"
                select
                value={orthoId}
                error={!!errors?.ortho}
                onChange={handleInputChange}
                name={UserField.ORTHO}
                label="Selectionnez votre orthophoniste:"
            >
                {listeOrtho && listeOrtho.map((orth: any) => (
                    <MenuItem value={orth.id} key={orth.id}>
                        {`${orth.prenom} ${orth.nom}`}
                    </MenuItem>
                ))}
            </TextField>
        )}
        {fields.includes(UserField.NOM) && (
            <TextField
                margin="dense"
                id="nom-input"
                label="Nom"
                name={UserField.NOM}
                className={classes.input}
                error={!!errors?.nom}
                placeholder="Entrez votre nom"
                onChange={handleInputChange}
                helperText={errors?.nom}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Person />
                        </InputAdornment>
                    ),
                }}
            />
        )}
        {fields.includes(UserField.PRENOM) && (
            <TextField
                margin="dense"
                id="prenom-input"
                label="Prénom"
                name={UserField.PRENOM}
                className={classes.input}
                error={!!errors?.prenom}
                placeholder="Entrez votre prénom"
                onChange={handleInputChange}
                helperText={errors?.prenom}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Person />
                        </InputAdornment>
                    ),
                }}
            />
        )}
        {fields.includes(UserField.EMAIL) && (
            <TextField
                fullWidth
                margin="dense"
                id="email-input"
                label="Adresse email"
                name={UserField.EMAIL}
                type="email"
                error={!!errors?.email}
                placeholder="Entrez votre adresse email"
                onChange={handleInputChange}
                helperText={errors?.email}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Mail />
                        </InputAdornment>
                    ),
                }}
            />
        )}
        {fields.includes(UserField.NUMERO_TEL) && (
            <TextField
                fullWidth
                margin="dense"
                id="numeroTel-input"
                label="Numéro de téléphone (Optionnel)"
                name={UserField.NUMERO_TEL}
                error={!!errors?.numeroTel}
                placeholder="Entrez votre numéro de téléphone"
                onChange={handleInputChange}
                helperText={errors?.numeroTel}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Phone />
                        </InputAdornment>
                    ),
                }}
            />
        )}
        {fields.includes(UserField.PASSWORD) && (
            <TextField
                fullWidth
                margin="dense"
                type="password"
                id="password-input"
                label="Mot de passe"
                name={UserField.PASSWORD}
                error={!!errors?.password}
                placeholder="Entrez votre mot de passe"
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
        {fields.includes(UserField.CONFIRM_PASSWORD) && (
            <TextField
                fullWidth
                margin="dense"
                type="password"
                id="confirmPassword-input"
                label="Confirmez votre mot de passe"
                name={UserField.CONFIRM_PASSWORD}
                placeholder="Confirmez votre mot de passe"
                error={!!errors?.confirmPassword}
                onChange={handleInputChange}
                helperText={errors?.confirmPassword}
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
    classes: { [key:string]: string},
    fields: Array<UserField>,
    errors?: ErrorUser,
    handleInputChange?: ((event: ChangeEvent) => void),
    orthoId?: number
    listeOrtho?: Array<object>,
}

export default withStyles(styles)(UserForm);

import React from 'react';
import PropTypes from 'prop-types';
import {
    FormControl,
    Input,
    InputAdornment,
    InputLabel,
    MenuItem,
    Select,
} from '@material-ui/core';
import {
    Mail, Person, Phone, Lock,
} from '@material-ui/icons';
import { withStyles } from '@material-ui/core/styles';
import Alert from '@material-ui/lab/Alert';

const styles = () => ({
    input: {
        width: '50%',
    },
});

function UserForm(props) {
    const {
        classes, errors, handleInputChange, errorIndicator, fields,
        ortho, listeOrtho,
    } = props;
    return (
        <form noValidate>
            {errors.map((error) => (
                <Alert variant="filled" severity="error" key={error}>{error}</Alert>
            ))}
            {fields.includes('ortho') && (
                <FormControl fullWidth margin="dense" error={errorIndicator.ortho}>
                    <InputLabel variant="outlined" id="select-ortho-label">
                        Selectionnez votre orthophoniste:
                    </InputLabel>
                    <Select
                        labelId="select-ortho-label"
                        name="ortho"
                        onChange={handleInputChange}
                        id="select-plage"
                        value={ortho}
                    >
                        {listeOrtho.map((orth) => (
                            <MenuItem value={orth.id} key={orth.id}>
                                {`${orth.prenom} ${orth.nom}`}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            )}

            {fields.includes('nom') && (
                <FormControl className={classes.input} margin="dense" error={errorIndicator.nom}>
                    <InputLabel htmlFor="nom-input">Nom</InputLabel>
                    <Input
                        name="nom"
                        placeholder="Entrez votre nom"
                        type="text"
                        id="nom-input"
                        onChange={handleInputChange}
                        startAdornment={(
                            <InputAdornment position="start">
                                <Person />
                            </InputAdornment>
                        )}
                    />
                </FormControl>
            )}
            {fields.includes('prenom') && (
                <FormControl className={classes.input} margin="dense" error={errorIndicator.prenom}>
                    <InputLabel htmlFor="prenom-input">Prénom</InputLabel>
                    <Input
                        name="prenom"
                        placeholder="Entrez votre prénom"
                        type="text"
                        id="prenom-input"
                        onChange={handleInputChange}
                        startAdornment={(
                            <InputAdornment position="start">
                                <Person />
                            </InputAdornment>
                        )}
                    />
                </FormControl>
            )}
            {fields.includes('email') && (
                <FormControl fullWidth margin="dense" error={errorIndicator.email}>
                    <InputLabel htmlFor="email-input">Adresse email</InputLabel>
                    <Input
                        name="email"
                        placeholder="Entrez votre adresse email"
                        type="email"
                        id="email-input"
                        onChange={handleInputChange}
                        startAdornment={(
                            <InputAdornment position="start">
                                <Mail />
                            </InputAdornment>
                        )}
                    />
                </FormControl>
            )}
            {fields.includes('numeroTel') && (
                <FormControl fullWidth margin="dense" error={errorIndicator.numero_tel}>
                    <InputLabel htmlFor="phone-input">Numéro de téléphone (Optionnel</InputLabel>
                    <Input
                        name="numeroTel"
                        placeholder="Entrez votre numéro de téléphone"
                        type="text"
                        id="phone-input"
                        onChange={handleInputChange}
                        startAdornment={(
                            <InputAdornment position="start">
                                <Phone />
                            </InputAdornment>
                        )}
                    />
                </FormControl>
            )}
            {fields.includes('password') && (
                <FormControl fullWidth margin="dense" error={errorIndicator.password}>
                    <InputLabel htmlFor="password-input">Mot de passe</InputLabel>
                    <Input
                        name="password"
                        placeholder="Entrez votre mot de passe"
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
            {fields.includes('confirmPassword') && (
                <FormControl fullWidth margin="dense" error={errorIndicator.password}>
                    <InputLabel htmlFor="password-confirm-input">Confirmez votre mot de passe</InputLabel>
                    <Input
                        name="confirmPassword"
                        placeholder="Confirmez votre mot de passe"
                        type="password"
                        id="password-confirm-input"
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

UserForm.propTypes = {
    fields: PropTypes.arrayOf(PropTypes.string).isRequired,
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    errors: PropTypes.arrayOf(PropTypes.string),
    errorIndicator: PropTypes.objectOf(PropTypes.bool),
    handleInputChange: PropTypes.func.isRequired,
    ortho: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    listeOrtho: PropTypes.arrayOf(PropTypes.object),
};

UserForm.defaultProps = {
    errors: [],
    errorIndicator: {},
    ortho: '',
    listeOrtho: [],
};

export default withStyles(styles)(UserForm);

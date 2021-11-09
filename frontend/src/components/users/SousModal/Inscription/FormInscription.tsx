import React, { useState } from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    Button, Checkbox, DialogActions,
    DialogContent, DialogTitle, FormControlLabel,
    InputAdornment, MenuItem,
} from '@material-ui/core';
import {
    Lock, Mail, Person, Phone,
} from '@material-ui/icons';
import { Form } from 'formik';
import { ButtonNormal, TextField } from '#share';
import routes from '#components/Routes';
import {
    OrthoData, UserData,
} from '#types';
import { FormHandler, messages, Yup } from '#utils';
import * as api from '#api';
import { UserType } from '#components/users/SousModal/InscriptionContainer';

const styles = () => ({
    input: {
        width: '50%',
    },
    dialogActions: {
        justifyContent: 'center',
    },
});

const initValues = {
    ortho: '',
    email: '',
    prenom: '',
    nom: '',
    numeroTel: '',
    password: '',
    confirmPassword: '',
};

const schema = Yup.object().shape({
    ortho: Yup.string(),
    email: Yup.string().required().email(),
    prenom: Yup.string().required(),
    nom: Yup.string().required(),
    numeroTel: Yup.string(),
    password: Yup.string().required(),
    confirmPassword: Yup.string().required().match('password', messages.PASSWORD_MISMATCH),
});

const FormInscription: React.FC<Props> = ({
    listOrtho, classes, userType, success,
    setUserType,
}) => {
    const [cgu, setCgu] = useState(false);
    const accpetCgu = (
        event: React.ChangeEvent<HTMLInputElement>, checked: boolean,
    ) => setCgu(checked);

    const validate = ({ ortho }: typeof initValues) => {
        const err : any = {};
        if (!ortho && userType === 'patient') err.ortho = messages.REQUIRED;
        return err;
    };

    const onSubmit = async ({ confirmPassword, ortho, ...values }: typeof initValues) => {
        const data: UserData = values;
        if (userType === 'patient') data.orthoId = Number(ortho);
        await api.inscription(data, userType === 'ortho');
        success?.();
    };
    return (
        <>
            <DialogTitle>
                Inscrivez-vous
                {userType !== 'ortho' && (
                    <div className="small-text text-muted ">
                        <span id="ortho-subscribe">
                            Vous êtes orthophoniste ?
                        </span>
                        <Button
                            aria-labelledby="ortho-subscribe"
                            onClick={() => setUserType('ortho')}
                        >
                            cliquez ici
                        </Button>
                    </div>
                )}
            </DialogTitle>
            <FormHandler
                initialValues={initValues}
                validate={validate}
                onSubmit={onSubmit}
                validationSchema={schema}
            >
                <Form>
                    <DialogContent>
                        {userType !== 'ortho' && (
                            <TextField
                                fullWidth
                                required
                                select
                                name="ortho"
                                label="Selectionnez votre orthophoniste:"
                            >
                                {listOrtho && listOrtho.map((orth: any) => (
                                    <MenuItem value={orth.id} key={orth.id}>
                                        {`${orth.prenom} ${orth.nom}`}
                                    </MenuItem>
                                ))}
                            </TextField>
                        )}
                        <TextField
                            required
                            label="Nom"
                            name="nom"
                            className={classes.input}
                            placeholder="Entrez votre nom"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Person />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            required
                            label="Prénom"
                            name="prenom"
                            className={classes.input}
                            placeholder="Entrez votre prénom"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Person />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            fullWidth
                            required
                            label="Adresse email"
                            name="email"
                            type="email"
                            placeholder="Entrez votre adresse email"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Mail />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            fullWidth
                            label="Numéro de téléphone (Optionnel)"
                            name="numeroTel"
                            placeholder="Entrez votre numéro de téléphone"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Phone />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            fullWidth
                            required
                            type="password"
                            label="Mot de passe"
                            name="password"
                            placeholder="Entrez votre mot de passe"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            fullWidth
                            required
                            type="password"
                            label="Confirmez votre mot de passe"
                            name="confirmPassword"
                            placeholder="Confirmez votre mot de passe"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <FormControlLabel
                            control={(
                                <Checkbox
                                    checked={cgu}
                                    onChange={accpetCgu}
                                    name="CGU"
                                    color="primary"
                                />
                            )}
                            label={(
                                <>
                                    J'accepte
                                    <a href={routes.cgu} target="_blank" rel="noopener noreferrer"> les conditions d\'utilisation</a>
                                </>
                            )}
                        />
                    </DialogContent>
                    <DialogActions className={classes.dialogActions}>
                        <ButtonNormal disabled={!cgu}>
                            S'enregistrer
                        </ButtonNormal>
                    </DialogActions>
                </Form>
            </FormHandler>
        </>
    );
};

interface Props {
    userType: UserType
    classes: { [key:string]: string },
    listOrtho: OrthoData[],
    success?: () => void
    setUserType: (u: UserType) => void
}

export default withStyles(styles)(FormInscription);

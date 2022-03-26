import React from 'react';
import { useHistory } from 'react-router-dom';
import {
    DialogActions, DialogContent, DialogContentText, DialogTitle,
    InputAdornment, Button as MuiButton,
} from '@mui/material';
import { AccountCircle, Mail } from '@mui/icons-material';
import { Form } from 'formik';
import { useAppDispatch } from 'store';
import { Button } from 'components/share/button';
import routes from 'routes';
import { LoginDialogType } from 'components/users/connexion/login-dialog-container';
import FormGlobalError from 'components/share/form-global-error';
import { FormHandler, Yup } from 'utils';
import { makeStyles } from '@mui/styles';
import * as actionsAuth from '#actions/auth';
import { TextField } from '#share';

const useStyles = makeStyles(() => ({
    dialogActions: {
        justifyContent: 'center',
    },
    accountIcon: {
        fontSize: 40,
    },
}));

const initValues = {
    email: '', password: '',
};

const schema = Yup.object().shape({
    email: Yup.string().required().email(),
    password: Yup.string().required(),
});

const LoginDialog: React.FC<Props> = ({
    changeDialog,
}) => {
    const classes = useStyles();
    const history = useHistory();
    const dispatch = useAppDispatch();
    const authLogin = (email: string, password: string) => dispatch(
        actionsAuth.authLogin(email, password),
    );

    const onSubmit = async ({ email, password }: typeof initValues) => {
        const isOrtho = await authLogin(email, password);
        if (isOrtho) history.push(routes.orthoPanel.agenda);
        else history.push(routes.rendezVous);
    };

    return (
        <>
            <DialogTitle>
                <AccountCircle className={classes.accountIcon} />
                Connexion
            </DialogTitle>
            <FormHandler
                initialValues={initValues}
                onSubmit={onSubmit}
                validationSchema={schema}
            >
                <Form>
                    <DialogContent dividers>
                        <FormGlobalError />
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
                            required
                            label="Mot de passe"
                            name="password"
                            type="password"
                            placeholder="Entrez votre mot de passe"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Mail />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <DialogContentText>
                            <span id="reset-password">
                                Mot de passe oublié ?
                            </span>
                            <MuiButton
                                aria-labelledby="reset-password"
                                variant="text"
                                onClick={() => changeDialog(LoginDialogType.RESET_PASSWORD)}
                            >
                                cliquez ici
                            </MuiButton>
                        </DialogContentText>
                    </DialogContent>

                    <DialogActions className={classes.dialogActions}>
                        <Button>
                            Connexion
                        </Button>
                    </DialogActions>
                </Form>
            </FormHandler>
        </>
    );
};

interface Props {
    changeDialog: (d: LoginDialogType) => void
}

export default LoginDialog;

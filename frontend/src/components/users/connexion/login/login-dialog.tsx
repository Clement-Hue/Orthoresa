import React from 'react';
import { useHistory } from 'react-router-dom';
import {
    Button, DialogActions, DialogContent, DialogContentText, DialogTitle, InputAdornment,
} from '@material-ui/core';
import { AccountCircle, Mail } from '@material-ui/icons';
import { Form } from 'formik';
import { withStyles } from '@material-ui/core/styles';
import { TextField } from '#share';
import { ButtonNormal } from '#components/share/Buttons';
import routes from '#components/Routes';
import * as actionsAuth from '#actions/auth';
import { FormHandler, Yup } from '#utils';
import { useAppDispatch } from '#components/store/store';
import { LoginDialogType } from '#components/users/connexion/login-dialog-container';
import FormGlobalError from '#components/share/form-global-error';

const styles = () => ({
    dialogActions: {
        justifyContent: 'center',
    },
    accountIcon: {
        fontSize: 40,
    },
});

const initValues = {
    email: '', password: '',
};

const schema = Yup.object().shape({
    email: Yup.string().required().email(),
    password: Yup.string().required(),
});

const LoginDialog: React.FC<Props> = ({
    classes, changeDialog,
}) => {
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
                            <Button
                                aria-labelledby="reset-password"
                                onClick={() => changeDialog(LoginDialogType.RESET_PASSWORD)}
                            >
                                cliquez ici
                            </Button>
                        </DialogContentText>
                    </DialogContent>

                    <DialogActions className={classes.dialogActions}>
                        <ButtonNormal>
                            Connexion
                        </ButtonNormal>
                    </DialogActions>
                </Form>
            </FormHandler>
        </>
    );
};

interface Props {
    classes: {[key: string]: string}
    changeDialog: (d: LoginDialogType) => void
}

export default withStyles(styles)(LoginDialog);

import React, { useEffect, useState } from 'react';
import {
    DialogActions, DialogContent, DialogTitle,
} from '@material-ui/core';
import { Form } from 'formik';
import * as api from '#api';
import { ButtonNormal, TextField } from '#share';
import { FormHandler, Yup } from '#utils';

enum Item {
    FORM = 'form',
    SUCCESS_MESSAGE = 'successMessage',
}

/**
 * Formulaire pour rénitialiser le mot de passe.
 * Demande l'adresse mail de l'utilisateur.
 */
const ResetPasswordForm: React.FC<{setItem: (i: Item) => void}> = ({ setItem }) => {
    /**
     * Affiche le message de succé si tout c'est bien passé
     * @param {*} data: adresse mail a envoyé au serveur
     */
    const onSubmit = async ({ email } : {email: string}) => {
        await api.initResetPassword({ email });
        setItem(Item.SUCCESS_MESSAGE);
    };
    return (
        <FormHandler
            initialValues={{ email: '' }}
            validationSchema={Yup.object().shape({
                email: Yup.string().required().email(),
            })}
            onSubmit={onSubmit}
        >
            <Form>
                <DialogContent dividers>
                    <TextField
                        fullWidth
                        required
                        type="email"
                        label="Veuillez saisir votre adresse email"
                        name="email"
                        placeholder="Entrez votre adresse email"
                    />
                </DialogContent>
                <DialogActions>
                    <ButtonNormal>
                        Envoyer
                    </ButtonNormal>
                </DialogActions>
            </Form>
        </FormHandler>
    );
};

/**
 * Message affiché si l'adresse mail existe et qu'aucun problème n'est survenue
 */
const SuccessMessage: React.FC<{handleClose: () => void}> = ({ handleClose }) => (
    <>
        <DialogContent dividers>
            Un email a été envoyé à votre adresse mail pour rénitialiser votre mot de passe
        </DialogContent>
        <DialogActions>
            <ButtonNormal onClick={handleClose}>
                Fermer
            </ButtonNormal>
        </DialogActions>
    </>
);

const ResetPasswordDialog: React.FC<Props> = ({ hiddenTab, handleClose }) => {
    const [item, setItem] = useState(Item.FORM);

    useEffect(() => {
        hiddenTab();
    }, [hiddenTab]);

    return (
        <>
            <DialogTitle>
                Récupération de mot de passe
            </DialogTitle>
            {
                {
                    [Item.FORM]: <ResetPasswordForm setItem={(i) => setItem(i)} />,
                    [Item.SUCCESS_MESSAGE]: <SuccessMessage handleClose={handleClose} />,
                }[item]
            }
        </>
    );
};

interface Props {
    hiddenTab: () => void,
    handleClose: () => void,
}

export default ResetPasswordDialog;

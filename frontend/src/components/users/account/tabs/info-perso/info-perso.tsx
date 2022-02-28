import React, { useState } from 'react';
import {
    List, ListItem, ListItemIcon, ListItemText, Divider,
} from '@material-ui/core';
import { HighlightOff } from '@material-ui/icons';
import { useHistory } from 'react-router-dom';
import { ConfirmDialog } from '#share';
import { RegistrationData } from '#types';
import InfoUserTable from '#components/users/account/tabs/info-perso/info-user-table';
import * as api from '#api';
import routes from '#components/Routes';
import { formatServError } from '#helpers';
import * as actionsAuth from '#actions/auth';
import { useAlertSnackbar } from '#components/share/alert-snackbar';
import { useAppDispatch } from '#components/store/store';

const InfoPerso: React.FC<Props> = ({
    user, handleUserDataChange,
}) => {
    const [confirmDelete, setConfirmDelete] = useState(false);
    const history = useHistory();
    const dispatch = useAppDispatch();
    const { alertMessage } = useAlertSnackbar();
    const logout = () => dispatch(actionsAuth.logout());

    const handleDeleteAccount = async () => {
        await api.deleteAccount();
        logout();
        history.push(routes.home);
    };

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone
     * @param value: valeur du champ qui a été changé
     * @param fieldname
     */
    const updateUserData = async (value: string, fieldname: string) => {
        const data: RegistrationData = { ...user, [fieldname]: value };
        try {
            const userData = await api.updateUser(data);
            alertMessage('success');
            handleUserDataChange(userData);
        } catch (err) {
            alertMessage('error', formatServError(err));
        }
    };

    return (
        <>
            <ConfirmDialog
                show={confirmDelete}
                title="Êtes-vous sûr de vouloir supprimer votre compte ?"
                buttonText="Supprimer mon compte"
                handleConfirm={handleDeleteAccount}
                handleClose={() => setConfirmDelete(false)}
            >
                Toutes vos informations personnelles seront définitivement supprimées.
                Vous serez aussitôt déconnecté.
            </ConfirmDialog>
            <InfoUserTable
                user={user}
                handleSubmit={updateUserData}
            />
            <Divider />
            <List component="nav" aria-label="options">
                <ListItem button onClick={() => setConfirmDelete(true)}>
                    <ListItemIcon>
                        <HighlightOff fontSize="large" color="secondary" />
                    </ListItemIcon>
                    <ListItemText primary="Supprimer mon compte" />
                </ListItem>
            </List>
        </>
    );
};

interface Props {
    user?: RegistrationData
    handleUserDataChange: (u: RegistrationData) => void
}

export default InfoPerso;

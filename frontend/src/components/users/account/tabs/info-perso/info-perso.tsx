import React, { useState } from 'react';
import {
    List, ListItem, ListItemIcon, ListItemText, Divider,
} from '@mui/material';
import { HighlightOff } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from 'store';
import { RegistrationData } from 'types';
import * as api from 'api';
import InfoUserTable from 'components/users/account/tabs/info-perso/info-user-table';
import routes from 'routes';
import { useAlertSnackbar } from 'components/share/alert-snackbar';
import { formatServError } from 'utils'; import { ConfirmDialog } from '#share';
import * as actionsAuth from '#actions/auth';

const InfoPerso: React.FC<Props> = ({
    user, handleUserDataChange,
}) => {
    const [confirmDelete, setConfirmDelete] = useState(false);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { alertMessage } = useAlertSnackbar();
    const logout = () => dispatch(actionsAuth.logout());

    const handleDeleteAccount = async () => {
        await api.deleteAccount();
        logout();
        navigate(routes.home);
    };

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone
     * @param value: valeur du champ qui a été changé
     * @param fieldname
     */
    const updateUserData = async (value: string, fieldname: string) => {
        const data = { ...user, [fieldname]: value };
        try {
            const userData = await api.updateUser(data);
            alertMessage('success');
            handleUserDataChange(userData);
        } catch (err) {
            alertMessage('error', formatServError(err));
            throw err;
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
    user: RegistrationData
    handleUserDataChange: (u: RegistrationData) => void
}

export default InfoPerso;

import React, { useState } from 'react';
import {
    List, ListItem, ListItemIcon, ListItemText, Divider,
} from '@material-ui/core';
import { HighlightOff } from '@material-ui/icons';
import { useHistory } from 'react-router-dom';
import { ThunkDispatch } from 'redux-thunk';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { ConfirmDialog, Feedback } from '#share';
import { UserData, ErrorUser } from '#types';
import InfoUserTable from '#components/users/account/tabs/info-perso/info-user-table';
import * as api from '#api';
import routes from '#components/Routes';
import { formatServError } from '#helpers';
import { AppActions } from '#components/store/types/actions';
import * as actionsAuth from '#actions/auth';

const InfoPerso: React.FC<Props> = ({
    logout, user, handleUserDataChange,
}) => {
    const [confirmDelete, setConfirmDelete] = useState(false);
    const history = useHistory();
    const [errors, setErrors] = useState<ErrorUser | null>(null);
    const [success, setSuccess] = useState(false);

    /**
     * Ferme le snackBar
     */
    const handleCloseAlert = (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => {
        if (reason === 'clickaway') return;
        setSuccess(false);
        setErrors(null);
    };

    const handleDeleteAccount = async () => {
        await api.deleteCompte();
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
        const data: UserData = { ...user, [fieldname]: value };
        try {
            const userData = await api.updateUser(data);
            setErrors(null);
            setSuccess(true);
            handleUserDataChange(userData);
        } catch (err) {
            setErrors(formatServError(err));
        }
    };

    return (
        <>
            <Feedback
                errors={errors}
                show={success}
                handleClose={handleCloseAlert}
            />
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

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    logout: bindActionCreators(actionsAuth.logout, dispatch),
});

interface Props {
    logout: () => void,
    user?: UserData
    handleUserDataChange: (u: UserData) => void
}

export default connect(null, mapDispatchToProps)(InfoPerso);

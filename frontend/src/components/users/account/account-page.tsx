import React, { useEffect, useState } from 'react';
import { ThunkDispatch } from 'redux-thunk';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { useHistory } from 'react-router-dom';
import * as actionsAuth from '#actions/auth';
import routes from '#components/Routes';
import * as api from '#api';
import TabContainer from './tab-container';
import { formatServError } from '#components/helpers';
import { ErrorUser, UserData } from '#components/types';
import { AppActions } from '#components/store/types/actions';

function AccountPage(props: Props) {
    const history = useHistory();
    const [user, setUser] = useState<UserData>();
    const [errors, setErrors] = useState<ErrorUser | null>(null);
    const [tabValue, setTabValue] = useState(0);
    const [successMessage, setSuccessMessage] = useState(false);

    /**
     * Passse d'un tab à un autre
     * @param event
     * @param tab: numéro du tab selectionné
     */
    const handleTabChange = (event: React.ChangeEvent<{}>, tab: number) => {
        setTabValue(tab);
        setErrors(errors);
    };

    /**
     * Ferme le snackBar
     */
    const handleCloseAlert = (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => {
        if (reason === 'clickaway') return;
        setSuccessMessage(false);
        setErrors(null);
    };

    /**
     * Charge du serveur les informations personnelles de l'utilisateur
     */
    async function getUserData() {
        const userData = await api.getUserData();
        setUser(userData);
    }

    async function handleDeleteCompte() {
        await api.deleteCompte();
        const { logout } = props;
        logout();
        history.push(routes.home);
    }

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone
     * @param value: valeur du champ qui a été changé
     * @param fieldname
     */
    async function updateUserData(value: string, fieldname: string) {
        const data: UserData = { ...user, [fieldname]: value };
        try {
            const userData = await api.updateUser(data);
            setSuccessMessage(true);
            setErrors(null);
            setUser(userData);
        } catch (err) {
            setErrors(formatServError(err));
        }
    }

    useEffect(() => {
        getUserData();
    }, []);

    return (
        <TabContainer
            handleTabChange={handleTabChange}
            updateUserData={updateUserData}
            handleCloseAlert={handleCloseAlert}
            handleDeleteCompte={handleDeleteCompte}
            tabValue={tabValue}
            errors={errors}
            successMessage={successMessage}
            user={user}
        />
    );
}

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    logout: bindActionCreators(actionsAuth.logout, dispatch),
});

interface Props {
    logout: () => void,
}

export default connect(null, mapDispatchToProps)(AccountPage);

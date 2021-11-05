import React, { useEffect, useState } from 'react';
import { ThunkDispatch } from 'redux-thunk';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { useHistory } from 'react-router-dom';
import * as actionsAuth from '#actions/auth';
import routes from '#components/Routes';
import * as api from '#api';
import TabContainer from './TabContainer';
import { formatServError, validateUser } from '#components/helpers';
import { ChangeEvent, ErrorUser, UserData } from '#components/types';
import { AppActions } from '#components/store/types/actions';

function ComptePage(props: Props) {
    const history = useHistory();
    const [user, setUser] = useState<UserData>();
    const [errors, setErrors] = useState<ErrorUser>();
    const [tabValue, setTabValue] = useState(0);
    const [successMessage, setSuccessMessage] = useState(false);
    const [passwords, setPasswords] = useState({ oldPassword: '', password: '', confirmPassword: '' });

    /**
     * Passse d'un tab à un autre
     * @param event
     * @param tab: numéro du tab selectionné
     */
    const handleTabChange = (event: React.ChangeEvent<{}>, tab: number) => {
        setTabValue(tab);
        setErrors(errors);
        setPasswords({ oldPassword: '', password: '', confirmPassword: '' });
    };

    /**
     * Ferme le snackBar
     */
    const handleCloseAlert = (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => {
        if (reason === 'clickaway') return;
        setSuccessMessage(false);
        setErrors(undefined);
    };

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    const handleInputUserChange = (e: ChangeEvent) => {
        e.preventDefault();
        setPasswords({ ...passwords, [e.target.name]: e.target.value });
    };

    /**
     * Charge du serveur les informations personnelles de l'utilisateur
     */
    async function getUserData() {
        const userData = await api.getUserData();
        setUser(userData);
    }

    /**
     * Envoie au serveur le nouveau et ancine mot de passe afin de le changer
     */
    async function changePassword(oldPassword: string, password: string) {
        try {
            await api.changePassword({ oldPassword, password });
            setSuccessMessage(true);
            setErrors(undefined);
        } catch (err) {
            setErrors(formatServError(err));
        }
    }

    /**
     * Vérfie que l'ancien mot de passe est bon, si oui, change le mot
     * de passe de l'utilisateur
     */
    const handleChangePassword = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const { password, confirmPassword, oldPassword } = passwords;
        const { err, data } = validateUser({ password, confirmPassword, oldPassword });
        if (err) setErrors(err);
        else if (data?.oldPassword && data?.password) {
            changePassword(data.oldPassword, data.password);
        }
    };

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
            setErrors(undefined);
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
            handleInputChange={handleInputUserChange}
            handleChangePassword={handleChangePassword}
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

interface State {
    user?: UserData,
    errors?: ErrorUser,
    successMessage: boolean,
    tabValue: number,
    oldPassword: string,
    password: string
    confirmPassword: string,
}

interface Props {
    logout: () => void,
}

export default connect(null, mapDispatchToProps)(ComptePage);

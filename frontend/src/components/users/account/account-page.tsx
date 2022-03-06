import React, { useEffect, useState } from 'react';
import TabContainer from './tab-container';
import * as api from '#api';
import { RegistrationData } from '#types';
import { ChangePassword, InfoPerso } from '#components/users/account/tabs';

function AccountPage() {
    const [user, setUser] = useState<RegistrationData>();

    /**
     * Charge du serveur les informations personnelles de l'utilisateur
     */
    async function getUserData() {
        const userData = await api.getUserInfo();
        setUser(userData);
    }

    useEffect(() => {
        getUserData();
    }, []);

    return (
        <TabContainer
            tab2={<ChangePassword />}
            tab1={(
                <InfoPerso
                    handleUserDataChange={(data) => setUser(data)}
                    user={user!}
                />
            )}
        />
    );
}

export default AccountPage;

import React, { useEffect, useState } from 'react';
import { RegistrationData } from 'types';
import * as api from 'api';
import { ChangePassword, InfoPerso } from 'components/users/account/tabs';
import TabContainer from './tab-container';

function AccountPage() {
    const [user, setUser] = useState<RegistrationData>();

    useEffect(() => {
        (async function getUserData() {
            const userData = await api.getUserInfo();
            setUser(userData);
        }());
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

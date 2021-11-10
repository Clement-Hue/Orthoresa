import React, { useEffect, useState } from 'react';
import * as api from '#api';
import { OrthoData, UserType } from '#types';
import { SubscriptionDialog, SuccessMessageDialog } from './Inscription';

const SubscriptionDialogContainer: React.FC<Props> = ({ handleClose, hiddenTab }) => {
    const [listOrtho, setListOrtho] = useState<OrthoData[]>([]);
    const [success, setSuccess] = useState(false);
    const [userType, setUserType] = useState<UserType>('patient');

    useEffect(() => {
        (async function fetch() {
            setListOrtho(await api.getListOrtho());
        }());
    }, []);

    const subscriptionSucceed = () => {
        setSuccess(true);
        hiddenTab();
    };

    return (
        <>
            {success ? (
                <SuccessMessageDialog
                    handleClose={handleClose}
                    userType={userType}
                />
            )
                : (
                    <SubscriptionDialog
                        listOrtho={listOrtho}
                        userType={userType}
                        setUserType={(u) => setUserType(u)}
                        success={subscriptionSucceed}
                    />
                ) }
        </>
    );
};

interface Props {
    handleClose: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    hiddenTab: () => void,
}

export default SubscriptionDialogContainer;

import React, { useEffect, useState } from 'react';
import * as api from '#api';
import { Doctor, UserType } from '#types';
import { SubscriptionDialog, SuccessMessageDialog } from './subscription';

const SubscriptionDialogContainer: React.FC<Props> = ({ handleClose, hiddenTab }) => {
    const [doctorList, setDoctorList] = useState<Doctor[]>([]);
    const [success, setSuccess] = useState(false);
    const [userType, setUserType] = useState<UserType>('patient');

    useEffect(() => {
        (async function fetch() {
            setDoctorList(await api.getDoctors());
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
                        doctorList={doctorList}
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

import React, { useEffect, useState } from 'react';
import * as api from '#api';
import { OrthoData } from '#types';
import { FormInscription, SuccessMessage } from './Inscription';

const InscriptionContainer: React.FC<Props> = ({ handleClose, hiddenTab }) => {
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
                <SuccessMessage
                    handleClose={handleClose}
                    userType={userType}
                />
            )
                : (
                    <FormInscription
                        listOrtho={listOrtho}
                        userType={userType}
                        setUserType={(u) => setUserType(u)}
                        success={subscriptionSucceed}
                    />
                ) }
        </>
    );
};

export type UserType = 'patient' | 'ortho'

interface Props {
    handleClose: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    hiddenTab: () => void,
}

export default InscriptionContainer;

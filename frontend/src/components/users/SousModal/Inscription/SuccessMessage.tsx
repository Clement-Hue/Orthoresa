import React from 'react';
import { DialogActions, DialogContent, DialogTitle } from '@material-ui/core';
import { ButtonNormal } from '#share';
import { UserType } from '#components/users/SousModal/InscriptionContainer';

const SuccessMessage: React.FC<Props> = ({ handleClose, userType }) => (
    <>
        <DialogTitle>
            Inscription réussie
        </DialogTitle>
        <DialogContent>
            Un email vous sera envoyé lorsque
            {' '}
            {userType !== 'patient' ? "l'administrateur " : 'votre orthophoniste '}
            aura validé votre inscription
        </DialogContent>
        <DialogActions>
            <ButtonNormal onClick={handleClose}>
                Fermer
            </ButtonNormal>
        </DialogActions>
    </>
);

interface Props {
    handleClose: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    userType: UserType,
}

export default SuccessMessage;

import React from 'react';
import { DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { UserType } from 'types';
import { FormButton } from '#share';

const SuccessMessageDialog: React.FC<Props> = ({ handleClose, userType }) => (
    <>
        <DialogTitle>
            Inscription réussie
        </DialogTitle>
        <DialogContent>
            Un email vous sera envoyé lorsque
            {' '}
            {userType !== 'Patient' ? "l'administrateur " : 'votre orthophoniste '}
            aura validé votre inscription
        </DialogContent>
        <DialogActions>
            <FormButton onClick={handleClose}>
                Fermer
            </FormButton>
        </DialogActions>
    </>
);

interface Props {
    handleClose: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    userType: UserType,
}

export default SuccessMessageDialog;

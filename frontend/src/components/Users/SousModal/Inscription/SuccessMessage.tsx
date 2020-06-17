import React from 'react';
import { DialogActions, DialogContent, DialogTitle } from '@material-ui/core';
import { ButtonNormal } from '#share';

const SuccessMessage: React.FC<Props> = ({ handleClose, orthoInscription }) => (
    <>
        <DialogTitle>
                Inscription réussie
        </DialogTitle>
        <DialogContent>
                Un email vous sera envoyé lorsque
            {orthoInscription ? "l'administrateur" : 'votre orthophoniste '}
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
    orthoInscription: boolean,
}


export default SuccessMessage;

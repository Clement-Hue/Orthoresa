import React from 'react';
import { Typography } from '@material-ui/core';
import { ButtonNormal } from '#components/share/Buttons';


const SuccessMessage: React.FC<Props> = ({
    classes, handleClose,
}) => (
    <>
        <Typography className={classes.center}>
            Rendez-vous pris avec succès.
            Un email vous sera envoyé dès que votre orthophoniste
            aura confirmé le rendez-vous
        </Typography>
        <div className={classes.center}>
            <ButtonNormal onClick={handleClose}>
                Fermer
            </ButtonNormal>
        </div>
    </>
);

interface Props {
    handleClose: () => void,
    classes: { [key:string]: string },
}

export default SuccessMessage;

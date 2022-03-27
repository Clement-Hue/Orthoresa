import React from 'react';
import { Typography } from '@mui/material';
import { Button } from '#share';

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
            <Button onClick={handleClose}>
                Fermer
            </Button>
        </div>
    </>
);

interface Props {
    handleClose: () => void,
    classes: { [key:string]: string },
}

export default SuccessMessage;

import React from 'react';
import PropTypes from 'prop-types';
import { Typography } from '@material-ui/core';
import { ButtonNormal } from '#components/share/Buttons';


function SuccessMessage(props) {
    const { classes, handleClose } = props;
    return (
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
}

SuccessMessage.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    handleClose: PropTypes.func.isRequired,
};

export default SuccessMessage;

import React from 'react';
import PropTypes from 'prop-types';
import {
    CircularProgress,
    Typography,
} from '@material-ui/core';
import { ButtonNormal } from '#components/share/Buttons';

function Validation(props) {
    const {
        classes, date, loading, handleValidation,
    } = props;
    return (
        <>
            {loading ? (
                <div className={classes.center}>
                    <CircularProgress />
                </div>
            ) : (
                <Typography className={classes.center}>
                    Voulez-vous prendre rendez-vous avec votre orthophoniste le
                    {` ${date}`}
                    ?
                </Typography>
            )}
            <div className={classes.center}>
                <ButtonNormal
                    onClick={handleValidation}
                >
                    Valider
                </ButtonNormal>
            </div>
        </>
    );
}

Validation.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    handleValidation: PropTypes.func.isRequired,
    date: PropTypes.string.isRequired,
    loading: PropTypes.bool,
};

Validation.defaultProps = {
    loading: false,
};

export default Validation;

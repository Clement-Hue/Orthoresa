import React from 'react';
import PropTypes from 'prop-types';
import {
    Snackbar,
} from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';

function Feedback(props) {
    const { errors, handleClose, show } = props;
    return (
        <>
            <Snackbar
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                open={show}
                autoHideDuration={1500}
                onClose={handleClose}
            >
                <Alert onClose={handleClose} variant="filled" severity="success">
                    Modification effectuée !
                </Alert>
            </Snackbar>
            {errors.map((error) => (
                <Snackbar
                    key={error}
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                    open={errors.length > 0}
                    autoHideDuration={3000}
                    onClose={handleClose}
                >
                    <Alert
                        onClose={handleClose}
                        variant="filled"
                        severity="error"
                        key={error}
                    >
                        {error}
                    </Alert>
                </Snackbar>
            ))}
        </>
    );
}

Feedback.propTypes = {
    errors: PropTypes.arrayOf(PropTypes.string).isRequired,
    show: PropTypes.bool,
    handleClose: PropTypes.func.isRequired,
};

Feedback.defaultProps = {
    show: false,
};

export default Feedback;

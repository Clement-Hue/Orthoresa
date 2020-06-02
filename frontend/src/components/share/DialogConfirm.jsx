import React from 'react';
import PropTypes from 'prop-types';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { ButtonDelete } from './Buttons';

function DialogConfirm(props) {
    const {
        show, handleClose, handleConfirme, title, children, buttonText, errors,
        loading,
    } = props;
    return (
        <Dialog
            open={show}
            onClose={handleClose}
            aria-labelledby="alert-supprime-patient"
            aria-describedby="alert-confirmation"
        >
            <DialogTitle id="alert-supprime-patient">
                {title}
            </DialogTitle>
            <DialogContent>
                {errors.map((error) => (
                    <Alert severity="error" variant="filled" key={error}>{error}</Alert>
                ))}
                {!errors.length && (
                    <DialogContentText id="alert-confirmation">
                        {children}
                    </DialogContentText>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} color="primary">
                    Annuler
                </Button>
                {!errors.length && (
                    <ButtonDelete
                        onClick={handleConfirme}
                        loading={loading}
                    >
                        {buttonText}
                    </ButtonDelete>
                )}
            </DialogActions>
        </Dialog>
    );
}

DialogConfirm.propTypes = {
    show: PropTypes.bool.isRequired,
    loading: PropTypes.bool,
    errors: PropTypes.arrayOf(PropTypes.string),
    title: PropTypes.string.isRequired,
    buttonText: PropTypes.string.isRequired,
    handleConfirme: PropTypes.func.isRequired,
    handleClose: PropTypes.func.isRequired,
    children: PropTypes.oneOfType([
        PropTypes.arrayOf(PropTypes.node),
        PropTypes.node,
    ]).isRequired,
};

DialogConfirm.defaultProps = {
    errors: [],
    loading: false,
};

export default DialogConfirm;

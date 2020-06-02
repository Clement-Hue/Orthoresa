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
import { ButtonDelete } from './Buttons';

function DialogConfirm(props) {
    const {
        show, handleClose, handleConfirme, title, children, buttonText,
        loading, disabled,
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
                <DialogContentText id="alert-confirmation">
                    {children}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} color="primary">
                    Annuler
                </Button>
                <ButtonDelete
                    onClick={handleConfirme}
                    loading={loading}
                    disabled={disabled}
                >
                    {buttonText}
                </ButtonDelete>
            </DialogActions>
        </Dialog>
    );
}

DialogConfirm.propTypes = {
    show: PropTypes.bool.isRequired,
    disabled: PropTypes.bool,
    loading: PropTypes.bool,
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
    loading: false,
    disabled: false,
};

export default DialogConfirm;

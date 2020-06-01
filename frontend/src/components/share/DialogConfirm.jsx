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
        show, handleClose, handleConfirme, title, contentText, buttonText,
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
                    {contentText}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} color="primary">
                    Annuler
                </Button>
                <ButtonDelete
                    onClick={handleConfirme}
                >
                    {buttonText}
                </ButtonDelete>
            </DialogActions>
        </Dialog>
    );
}

DialogConfirm.propTypes = {
    show: PropTypes.bool.isRequired,
    title: PropTypes.string.isRequired,
    contentText: PropTypes.string.isRequired,
    buttonText: PropTypes.string.isRequired,
    handleConfirme: PropTypes.func.isRequired,
    handleClose: PropTypes.func.isRequired,
};

export default DialogConfirm;

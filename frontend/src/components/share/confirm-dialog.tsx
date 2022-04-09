import React from 'react';
import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from '@mui/material';
import { CancelButton, Button } from '#share';

const ConfirmDialog: React.FC<Props> = ({
    show, handleClose, handleConfirm, title, children, buttonText,
    disabled = false,
}) => (
    <Dialog
        open={show}
        onClose={handleClose}
        aria-labelledby="confirm-dialog-title"
        aria-describedby="alert-confirmation"
    >
        <DialogTitle id="confirm-dialog-title">
            {title}
        </DialogTitle>
        <DialogContent>
            {children}
        </DialogContent>
        <DialogActions>
            <CancelButton onClick={handleClose} color="primary" />
            <Button
                onClick={handleConfirm}
                disabled={disabled}
                variant="contained"
                color="error"
            >
                {buttonText}
            </Button>
        </DialogActions>
    </Dialog>
);

interface Props {
    show: boolean,
    disabled?: boolean,
    title: string,
    buttonText: string,
    handleConfirm: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    handleClose: () => void,
}

export default ConfirmDialog;

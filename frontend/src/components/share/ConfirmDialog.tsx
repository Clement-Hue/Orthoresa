import React from 'react';
import {
    Button as MuiButton,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from '@mui/material';
import { Button } from 'components/share/button';

const ConfirmDialog: React.FC<Props> = ({
    show, handleClose, handleConfirm, title, children, buttonText,
    loading = false, disabled = false,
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
            <DialogContentText id="alert-confirmation">
                {children}
            </DialogContentText>
        </DialogContent>
        <DialogActions>
            <MuiButton onClick={handleClose} color="primary">
                Annuler
            </MuiButton>
            <Button
                onClick={handleConfirm}
                loading={loading}
                disabled={disabled}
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
    loading?: boolean,
    title: string,
    buttonText: string,
    handleConfirm: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    handleClose: () => void,
}

export default ConfirmDialog;

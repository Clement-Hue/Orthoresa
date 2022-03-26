import React from 'react';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from '@mui/material';
import { ButtonDelete } from 'components/share/button';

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
            <Button onClick={handleClose} color="primary">
                Annuler
            </Button>
            <ButtonDelete
                onClick={handleConfirm}
                loading={loading}
                disabled={disabled}
            >
                {buttonText}
            </ButtonDelete>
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

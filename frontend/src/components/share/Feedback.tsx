import React from 'react';
import {
    Snackbar, SnackbarCloseReason,
} from '@mui/material';
import { Alert } from '@mui/lab';

const Feedback: React.FC<Props> = ({
    errors, handleClose, show = false,
}) => (
    <>
        <Snackbar
            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            open={show}
            autoHideDuration={1500}
            onClose={handleClose}
        >
            <Alert aria-label="valider" variant="filled" severity="success">
                Modification effectuée !
            </Alert>
        </Snackbar>
        {errors && Object.values(errors).map((error) => (
            <Snackbar
                key={error}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                open={Object.values(errors).length > 0}
                autoHideDuration={3000}
                onClose={handleClose}
            >
                <Alert
                    aria-label="erreur"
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

interface Props {
    errors?: {[key:string]: string | undefined} | null,
    show?: boolean,
    handleClose?: (event: Event | React.SyntheticEvent<any, Event>,
                   reason: SnackbarCloseReason) => void,
}

export default Feedback;

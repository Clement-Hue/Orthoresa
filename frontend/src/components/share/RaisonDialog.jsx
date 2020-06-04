import React from 'react';
import PropTypes from 'prop-types';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    InputLabel,
    Input,
} from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { ButtonDelete, ButtonNormal } from './Buttons';


function RaisonDialog(props) {
    const {
        show, handleClose, handleConfirme, title, buttonText,
        disabled, raison, handleInputChange, errors, tooltip,
        buttonType,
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
                    <FormControl fullWidth>
                        <InputLabel htmlFor="raison-input">Raison</InputLabel>
                        <Input
                            name="raison"
                            type="text"
                            id="raison-input"
                            placeholder="Entrez une raison"
                            multiline
                            rows={4}
                            value={raison}
                            onChange={handleInputChange}
                        />
                    </FormControl>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} color="primary">
                    Annuler
                </Button>
                {!errors.length && buttonType === 'delete' && (
                    <ButtonDelete
                        onClick={handleConfirme}
                        disabled={disabled}
                        tooltip={tooltip}
                    >
                        {buttonText}
                    </ButtonDelete>
                )}
                {!errors.length && buttonType === 'normal' && (
                    <ButtonNormal
                        onClick={handleConfirme}
                        disabled={disabled}
                        tooltip={tooltip}
                    >
                        {buttonText}
                    </ButtonNormal>
                )}
            </DialogActions>
        </Dialog>
    );
}

RaisonDialog.propTypes = {
    raison: PropTypes.string.isRequired,
    show: PropTypes.bool.isRequired,
    disabled: PropTypes.bool,
    title: PropTypes.string.isRequired,
    buttonText: PropTypes.string.isRequired,
    handleConfirme: PropTypes.func.isRequired,
    handleClose: PropTypes.func.isRequired,
    handleInputChange: PropTypes.func.isRequired,
    errors: PropTypes.arrayOf(PropTypes.string),
    tooltip: PropTypes.string,
    buttonType: PropTypes.string,
};

RaisonDialog.defaultProps = {
    disabled: false,
    errors: [],
    tooltip: '',
    buttonType: 'delete',
};

export default RaisonDialog;

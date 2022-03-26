import React from 'react';
import {
    Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, Input,
} from '@mui/material';
import { ChangeEvent } from 'types';
import { ButtonDelete, ButtonNormal } from 'components/share/button';
import ShowErrors from './ShowErrors';

const RaisonDialog: React.FC<Props> = ({
    show, handleClose, handleConfirm, title, buttonText,
    disabled = false, raison, handleInputChange, errors, tooltip,
    buttonType = 'delete',
}) => (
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
            <ShowErrors errors={errors} />
            {!errors && (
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
            {!errors && buttonType === 'delete' && (
                <ButtonDelete
                    onClick={handleConfirm}
                    disabled={disabled}
                    tooltip={tooltip}
                >
                    {buttonText}
                </ButtonDelete>
            )}
            {!errors && buttonType === 'normal' && (
                <ButtonNormal
                    onClick={handleConfirm}
                    disabled={disabled}
                    tooltip={tooltip}
                >
                    {buttonText}
                </ButtonNormal>
            )}
        </DialogActions>
    </Dialog>
);

interface Props {
    raison: string,
    show: boolean,
    disabled?: boolean,
    title: string,
    buttonText: string,
    tooltip?: string,
    buttonType?: 'delete' | 'normal',
    errors?: {[key:string]: string | undefined},
    handleConfirm: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    handleClose: () => void,
    handleInputChange: (e: ChangeEvent) => void,
}

export default RaisonDialog;

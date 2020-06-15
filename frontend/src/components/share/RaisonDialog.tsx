import React from 'react';
import {
    Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, Input,
} from '@material-ui/core';
import { ButtonDelete, ButtonNormal } from './Buttons';
import ShowErrors from './ShowErrors';
import { ChangeEvent } from '#components/Interfaces';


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
            {!errors?.length && (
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
            {!errors?.length && buttonType === 'delete' && (
                <ButtonDelete
                    onClick={handleConfirm}
                    disabled={disabled}
                    tooltip={tooltip}
                >
                    {buttonText}
                </ButtonDelete>
            )}
            {!errors?.length && buttonType === 'normal' && (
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

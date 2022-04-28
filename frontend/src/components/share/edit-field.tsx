import React, { HTMLProps, KeyboardEvent } from 'react';
import { IconButton, Input, InputProps } from '@mui/material';
import { Cancel, CheckCircle } from '@mui/icons-material';

const EditField: React.FC<Props> = ({
    edit = false, value,
    onValidate, onCancel, ...props
}) => {
    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') onValidate?.();
        else if (e.key === 'Escape') onCancel?.();
    };
    if (!edit) {
        return (
            <span {...props as HTMLProps<HTMLSpanElement>}>{value}</span>
        );
    }
    return (
        <>
            <Input
                autoFocus
                type="text"
                onKeyDown={handleKeyDown}
                value={value}
                {...props}
            />
            <IconButton
                aria-label="Valider"
                onClick={onValidate}
            >
                <CheckCircle color="success" />
            </IconButton>
            <IconButton
                aria-label="Annuler"
                onClick={onCancel}
            >
                <Cancel color="error" />
            </IconButton>
        </>
    );
};

interface Props extends InputProps {
    edit?: boolean
    value?: string
    onValidate?: () => void
    onCancel?: () => void
}

export default EditField;

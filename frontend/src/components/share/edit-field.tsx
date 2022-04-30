import React, {
    HTMLProps, KeyboardEvent, useEffect, useState,
} from 'react';
import { IconButton, Input, InputProps } from '@mui/material';
import { Cancel, CheckCircle } from '@mui/icons-material';

const EditField: React.FC<Props> = ({
    edit = false, initValue,
    onValidate, onCancel, ...props
}) => {
    const [value, setValue] = useState<string | undefined>('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setValue(initValue);
    }, [initValue]);

    const handleValidation = async () => {
        if (value === undefined) return;
        try {
            setLoading(true);
            await onValidate?.(value);
        } catch (err) {
            setValue(initValue);
        } finally {
            setLoading(false);
        }
    };
    const handleCancellation = () => {
        onCancel?.();
        setValue(initValue);
    };
    const handleKeyDown = async (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') await handleValidation();
        else if (e.key === 'Escape') handleCancellation();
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
                disabled={loading}
                type="text"
                onKeyDown={handleKeyDown}
                onChange={(e) => setValue(e.target.value)}
                value={value}
                {...props}
            />
            <IconButton
                aria-label="Valider"
                onClick={handleValidation}
            >
                <CheckCircle color="success" />
            </IconButton>
            <IconButton
                aria-label="Annuler"
                onClick={handleCancellation}
            >
                <Cancel color="error" />
            </IconButton>
        </>
    );
};

interface Props extends InputProps {
    edit?: boolean
    initValue?: string
    onValidate?: (value: string) => void | Promise<void>
    onCancel?: () => void
}

export default EditField;

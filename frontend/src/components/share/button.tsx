import React, { ForwardedRef, useContext } from 'react';
import {
    CircularProgress, Button as MuiButton, ButtonProps,
} from '@mui/material';
import { FormikContext } from 'formik';
import { styled } from '@mui/styles';

export const Button = styled(MuiButton)({
    borderRadius: 15,
});

export const FormButton = React.forwardRef(({
    classes, onClick, loading, disabled, children, variant = 'contained',
    ...props
}: Props, ref: ForwardedRef<HTMLButtonElement>) => {
    const formikContext = useContext(FormikContext);
    const isLoading = loading === undefined && formikContext ? formikContext.isSubmitting : loading;
    const disabling = disabled === undefined && formikContext ? !(formikContext.dirty
        && formikContext.isValid) : disabled;
    return (isLoading) ? (
        <Button ref={ref} classes={classes} variant={variant} disabled>
            <CircularProgress size={24} />
            Chargement...
        </Button>
    ) : (
        <Button
            type={onClick ? 'button' : 'submit'}
            classes={classes}
            ref={ref}
            disabled={disabling}
            variant={variant}
            onClick={onClick}
            {...props}
        >
            {children}
        </Button>
    );
});

export const CancelButton = (props: ButtonProps) => (
    <Button variant="text" color="error" {...props}>
        Annuler
    </Button>
);

interface Props extends ButtonProps {
    onClick?: ((event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void),
    classes?: { [key:string]: string }
    disabled?: boolean,
    loading?: boolean,
}

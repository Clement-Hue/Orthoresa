import React, { ForwardedRef, useContext } from 'react';
import {
    CircularProgress, Button as MuiButton, ButtonProps,
} from '@mui/material';
import { FormikContext } from 'formik';

const Button = React.forwardRef(({
    classes, onClick, loading, disabled, children,
    ...props
}: Props, ref: ForwardedRef<HTMLButtonElement>) => {
    const formikContext = useContext(FormikContext);
    const isLoading = loading === undefined && formikContext ? formikContext.isSubmitting : loading;
    const disabling = disabled === undefined && formikContext ? !(formikContext.dirty
        && formikContext.isValid) : disabled;
    const sx = { borderRadius: 15 };
    return (isLoading) ? (
        <MuiButton ref={ref} sx={sx} classes={classes} variant="contained" disabled>
            <CircularProgress size={24} />
            Chargement...
        </MuiButton>
    ) : (
        <MuiButton
            type={onClick ? 'button' : 'submit'}
            classes={classes}
            ref={ref}
            disabled={disabling}
            variant="contained"
            onClick={onClick}
            sx={sx}
            {...props}
        >
            {children}
        </MuiButton>
    );
});

export const CancelButton = (props: ButtonProps) => (
    <MuiButton variant="text" color="error" {...props}>
        Annuler
    </MuiButton>
);

interface Props extends ButtonProps {
    onClick?: ((event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void),
    classes?: { [key:string]: string }
    disabled?: boolean,
    loading?: boolean,
}

export default Button;

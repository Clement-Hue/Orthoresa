import React, { useContext } from 'react';
import { withStyles } from '@mui/styles';
import {
    CircularProgress, Button as MuiButton, ButtonProps,
} from '@mui/material';
import { FormikContext } from 'formik';
import Tooltip from './Tooltip';

const Button: React.FC<Props> = ({
    classes, onClick, tooltip = '', loading, disabled, children,
    ...props
}) => {
    const formikContext = useContext(FormikContext);
    const isLoading = loading === undefined && formikContext ? formikContext.isSubmitting : loading;
    const disabling = disabled === undefined && formikContext ? !(formikContext.dirty
        && formikContext.isValid) : disabled;
    const sx = { borderRadius: 15 };
    return (isLoading) ? (
        <MuiButton sx={sx} classes={classes} variant="contained" disabled>
            <CircularProgress size={24} />
            Chargement...
        </MuiButton>
    ) : (
        <Tooltip
            arrow
            title={tooltip}
            placement="top"
        >
            <MuiButton
                type={onClick ? 'button' : 'submit'}
                classes={classes}
                disabled={disabling}
                variant="contained"
                onClick={onClick}
                sx={sx}
                {...props}
            >
                {children}
            </MuiButton>
        </Tooltip>
    );
};

interface Props extends ButtonProps {
    onClick?: ((event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void),
    classes?: { [key:string]: string }
    disabled?: boolean,
    loading?: boolean,
    tooltip?: string | React.ReactElement
}

const ButtonNormal = withStyles({
    root: {
        backgroundColor: '#cc7000',
        '&:disabled': {
            backgroundColor: '#e8af64',
        },
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
})(Button);

const ButtonDelete = withStyles({
    root: {
        backgroundColor: '#ff4d4d',
        '&:disabled': {
            backgroundColor: '#ff9999',
        },
        '&:hover': {
            backgroundColor: '#ff9999',
        },
    },
})(Button);

const ButtonLight = withStyles({
    root: {
        backgroundColor: '#ffb366',
        '&:disabled': {
            backgroundColor: '#ffd9b3',
        },
        '&:hover': {
            backgroundColor: '#ffcc99',
        },
    },
})(Button);

export {
    ButtonNormal,
    ButtonDelete,
    ButtonLight,
    Button,
};

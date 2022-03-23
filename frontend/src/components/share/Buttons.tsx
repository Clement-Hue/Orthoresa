import React, { useContext } from 'react';
import { withStyles } from '@mui/styles';
import {
    CircularProgress, Button,
} from '@mui/material';
import { FormikContext } from 'formik';
import Tooltip from './Tooltip';

const MyButton: React.FC<Props> = ({
    classes, onClick, tooltip = '', loading, disabled, children,
}) => {
    const formikContext = useContext(FormikContext);
    const isLoading = loading === undefined && formikContext ? formikContext.isSubmitting : loading;
    const disabling = disabled === undefined && formikContext ? !(formikContext.dirty
        && formikContext.isValid) : disabled;
    return (isLoading) ? (
        <Button classes={classes} variant="contained" disabled>
            <CircularProgress size={24} />
            Chargement...
        </Button>
    ) : (
        <Tooltip
            arrow
            title={tooltip}
            placement="top"
        >
            <Button
                type={onClick ? 'button' : 'submit'}
                classes={classes}
                disabled={disabling}
                variant="contained"
                onClick={onClick}
            >
                {children}
            </Button>
        </Tooltip>
    );
};

interface Props {
    onClick?: ((event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void),
    classes: { [key:string]: string }
    disabled?: boolean,
    loading?: boolean,
    tooltip?: string | React.ReactElement
}

const ButtonNormal = withStyles({
    root: {
        backgroundColor: '#cc7000',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#e8af64',
        },
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
})(MyButton);

const ButtonDelete = withStyles({
    root: {
        backgroundColor: '#ff4d4d',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#ff9999',
        },
        '&:hover': {
            backgroundColor: '#ff9999',
        },
    },
})(MyButton);

const ButtonLight = withStyles({
    root: {
        backgroundColor: '#ffb366',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#ffd9b3',
        },
        '&:hover': {
            backgroundColor: '#ffcc99',
        },
    },
})(MyButton);

export {
    ButtonNormal,
    ButtonDelete,
    ButtonLight,
};

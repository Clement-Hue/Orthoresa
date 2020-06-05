import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    Tooltip, CircularProgress, Button,
} from '@material-ui/core';

const TooltipButton = withStyles({
    tooltip: {
        fontSize: 14,
        backgroundColor: '#cc7000',
    },
})(Tooltip);

function MyButton(props) {
    const {
        classes, onClick, tooltip, loading, children, disabled,
    } = props;
    return (
        <>
            {(loading) ? (
                <Button classes={classes} variant="contained" disabled>
                    <CircularProgress size={24} />
                    Chargement...
                </Button>
            ) : (
                <TooltipButton
                    arrow
                    title={tooltip}
                    placement="top"
                >
                    <Button type={onClick ? 'button' : 'submit'} classes={classes} disabled={disabled} variant="contained" onClick={onClick}>
                        {children}
                    </Button>
                </TooltipButton>
            )}
        </>
    );
}

MyButton.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    children: PropTypes.oneOfType([
        PropTypes.arrayOf(PropTypes.node),
        PropTypes.node,
    ]).isRequired,
    disabled: PropTypes.bool,
    loading: PropTypes.bool,
    onClick: PropTypes.func,
    tooltip: PropTypes.string,
};

MyButton.defaultProps = {
    onClick: null,
    loading: false,
    tooltip: '',
    disabled: false,
};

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

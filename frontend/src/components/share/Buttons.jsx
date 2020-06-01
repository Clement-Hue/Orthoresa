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
        classes, onClick, tooltip, loading, text, disabled,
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
                    <Button classes={classes} disabled={disabled} variant="contained" onClick={onClick}>
                        { text }
                    </Button>
                </TooltipButton>
            )}
        </>
    );
}

MyButton.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    text: PropTypes.string.isRequired,
    disabled: PropTypes.bool,
    loading: PropTypes.bool,
    onClick: PropTypes.func.isRequired,
    tooltip: PropTypes.string,
};

MyButton.defaultProps = {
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

export {
    ButtonNormal,
    ButtonDelete,
};

import { Button } from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';

const ButtonNormal = withStyles({
    root: {
        backgroundColor: '#cc7000',
        borderRadius: 15,
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
})(Button);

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
})(Button);

export {
    ButtonNormal,
    ButtonDelete,
};

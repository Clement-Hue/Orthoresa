import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    Button,
    Dialog,
    Toolbar,
    Typography,
    AppBar,
} from '@material-ui/core';
import { Close } from '@material-ui/icons';
import StepperContainer from './PrendreRdv';

const styles = () => ({
    paperDialog: {
        backgroundColor: '#fcf1e9',
    },
});

const OrthoresaTitle = withStyles({
    root: {
        fontFamily: 'Pacifico',
        flexGrow: 1,
        fontSize: 30,
    },
})(Typography);


const TopBar = withStyles((theme) => ({
    root: {
        position: 'relative',
        marginBottom: theme.spacing(4),
        backgroundColor: '#ff7f50',
    },
}))(AppBar);

function PrendreRdvContainer(props) {
    const {
        classes, show, handleClose, handleSubmit,
    } = props;
    return (
        <Dialog
            fullScreen
            open={show}
            onClose={handleClose}
            PaperProps={{
                className: classes.paperDialog,
            }}
        >
            <TopBar position="static" elevation={0} className={classes.appBar}>
                <Toolbar>
                    <OrthoresaTitle noWrap>
                        Orthoresa
                    </OrthoresaTitle>
                    <Button onClick={handleClose} startIcon={<Close />}>
                        Annuler
                    </Button>
                </Toolbar>
            </TopBar>

            <StepperContainer
                newRdv={handleSubmit}
                handleClose={handleClose}
            />
        </Dialog>
    );
}

PrendreRdvContainer.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    show: PropTypes.bool.isRequired,
    handleClose: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func.isRequired,
};

export default withStyles(styles)(PrendreRdvContainer);

import React from 'react';
import { withStyles } from '@mui/styles';
import {
    Button, Dialog, Toolbar, Typography, AppBar,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { Reservation } from 'types';
import { Theme } from '@mui/material/styles';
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

const TopBar = withStyles((theme: Theme) => ({
    root: {
        position: 'relative',
        marginBottom: theme.spacing(4),
        backgroundColor: theme.palette.primary.main,
    },
}))(AppBar);

const PrendreRdvContainer: React.FC<Props> = ({
    classes, show, handleClose, handleSubmit,
}) => (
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
                <Button color="secondary" onClick={handleClose} startIcon={<Close />}>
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

interface Props {
    handleClose: () => void,
    handleSubmit: (newRdv: Reservation) => void,
    classes: { [key:string]: string},
    show: boolean,
}

export default withStyles(styles)(PrendreRdvContainer);

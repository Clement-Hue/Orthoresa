import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    Button, Dialog, Toolbar, Typography, AppBar,
} from '@material-ui/core';
import { Close } from '@material-ui/icons';
import StepperContainer from './PrendreRdv';
import { RdvPatient } from '#components/Interfaces';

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

interface Props {
    handleClose: () => void,
    handleSubmit: (newRdv: RdvPatient) => void,
    classes: { [key:string]: string},
    show: boolean,
}

export default withStyles(styles)(PrendreRdvContainer);

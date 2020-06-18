import React from 'react';
import { Link } from 'react-router-dom';
import {
    AppBar, Toolbar,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import routes from '#components/Routes';

const styles = () => ({
    appBar: {
        top: 'auto',
        bottom: 0,
        backgroundColor: '#FF7F50',
        marginTop: '10px',
    },
    toolbar: {
        minHeight: '20px',
    },
    grow: {
        flexGrow: 1,
    },
    link: {
        fontSize: 12,
        margin: '0 10px',
        color: '#160b03',
        '&:hover': {
            color: '#f5d4bc',
            textDecoration: 'none',
        },
    },
});


const Footer: React.FC<Props> = ({ classes }) => (
    <AppBar position="fixed" color="primary" className={classes.appBar}>
        <Toolbar className={classes.toolbar} variant="dense">
            <div className={classes.grow} />
            <Link className={classes.link} to={routes.mentionLegal}>Mentions légales</Link>
            <Link className={classes.link} to={routes.cgu}>Condition d'utilisation</Link>
            <Link className={classes.link} to={routes.confidentialite}>
                Politique de confidentialité
            </Link>
        </Toolbar>
    </AppBar>
);

interface Props {
    classes: { [key:string] : string},
}

export default withStyles(styles)(Footer);

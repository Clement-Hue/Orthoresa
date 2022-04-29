import React from 'react';
import { Link } from 'react-router-dom';
import routes from 'routes';
import { makeStyles } from '@mui/styles';
import { Theme } from '@mui/material/styles';

const useStyles = makeStyles((theme: Theme) => ({
    footer: {
        position: 'fixed',
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        bottom: 0,
        gap: 20,
        width: '100%',
        height: theme.components?.Footer.height,
        backgroundColor: theme.palette.primary.main,
    },
    link: {
        fontSize: 12,
        color: 'black',
        '&:hover': {
            color: 'white',
        },
    },
}));

const Footer: React.FC<{}> = () => {
    const classes = useStyles();
    return (
        <div role="contentinfo" className={classes.footer}>
            <div style={{ flexGrow: 1 }} />
            <Link className={classes.link} to={routes.mentionLegal}>Mentions légales</Link>
            <Link className={classes.link} to={routes.cgu}>Condition d'utilisation</Link>
            <Link className={classes.link} to={routes.confidentialite}>
                Politique de confidentialité
            </Link>
        </div>
    );
};

export default Footer;

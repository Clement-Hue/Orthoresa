import React from 'react';
import PropTypes from 'prop-types';
import { Link, withRouter } from 'react-router-dom';
import { AppBar, Toolbar, MenuItem } from '@material-ui/core';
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
});


const LinkPage = withStyles({
    root: {
        fontSize: 12,
        color: '#160b03',
        '&:hover': {
            color: '#f5d4bc',
            textDecoration: 'none',
        },
    },
})(MenuItem);


function Footer(props) {
    const { classes } = props;
    return (
        <AppBar position="fixed" color="primary" className={classes.appBar}>
            <Toolbar className={classes.toolbar} variant="dense">
                <div className={classes.grow} />
                <LinkPage component={Link} to={routes.mentionLegal}>Mentions légales</LinkPage>
                <LinkPage component={Link} to={routes.cgu}>Condition d'utilisation</LinkPage>
                <LinkPage component={Link} to={routes.confidentialite}>
                    Politique de confidentialité
                </LinkPage>
            </Toolbar>
        </AppBar>
    );
}

Footer.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
};

export default withRouter(withStyles(styles)(Footer));

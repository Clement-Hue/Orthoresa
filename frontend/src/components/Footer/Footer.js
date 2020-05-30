import React, { Component } from 'react';
import { Link, withRouter } from 'react-router-dom';
import { AppBar, Toolbar, MenuItem } from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import routes from '#components/Routes';

const styles = (theme) => ({
    appBar: {
        top: 'auto',
        bottom: 0,
        backgroundColor: '#FF7F50',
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


class Footer extends Component {
    render() {
        const { classes } = this.props;
        return (
            <AppBar position="fixed" color="primary" className={classes.appBar}>
                <Toolbar className={classes.toolbar} variant="dense">
                    <div className={classes.grow} />
                    <LinkPage component={Link} to={routes.mentionLegal}>Mentions légales</LinkPage>
                    <LinkPage component={Link} to={routes.cgu}>Condition d'utilisation</LinkPage>
                    <LinkPage component={Link} to={routes.confidentialite}>Politique de confidentialité</LinkPage>
                </Toolbar>
            </AppBar>
        );
    }
}

export default withRouter(withStyles(styles)(Footer));

import React, { useState } from 'react';
import { connect } from 'react-redux';
import { Link, withRouter, RouteComponentProps } from 'react-router-dom';
import clsx from 'clsx';
import {
    AppBar, Button, CssBaseline, Divider, Drawer, IconButton,
    ListItemIcon, MenuItem, MenuList, Toolbar, Typography,
} from '@material-ui/core';
import { withStyles, Theme } from '@material-ui/core/styles';
import HomeIcon from '@material-ui/icons/Home';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import MenuIcon from '@material-ui/icons/Menu';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import { ThunkDispatch } from 'redux-thunk';
import { bindActionCreators } from 'redux';
import * as actionsAuth from '#actions/auth';
import routes from '#components/Routes';
import { ConnexionContainer } from '#components/users';
import OrthoMenu from './OrthoMenu';
import PatientMenu from './PatientMenu';
import { AppState } from '#components/store/store';
import { AppActions } from '#components/store/types/actions';

const DRAWER_WIDTH = 240;

const styles = (theme: Theme) => ({
    root: {
        display: 'flex',
    },
    appBar: {
        transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        zIndex: 1000,
        backgroundColor: '#FF7F50',
    },
    appBarShift: {
        width: `calc(100% - ${DRAWER_WIDTH}px)`,
        marginLeft: DRAWER_WIDTH,
        transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
        }),
    },
    button: {
        backgroundColor: '#FF2F2F',
        '&:hover': {
            backgroundColor: '#FF8181',
        },
    },
    menuButton: {
        marginRight: theme.spacing(2),
    },
    hide: {
        display: 'none',
    },
    drawer: {
        width: DRAWER_WIDTH,
        flexShrink: 0,
    },
    drawerPaper: {
        width: DRAWER_WIDTH,
        backgroundColor: '#984141',
        color: 'white',
    },
    drawerHeader: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        ...theme.mixins.toolbar,
        justifyContent: 'flex-end',
    },
    content: {
        flexGrow: 1,
        padding: theme.spacing(3),
        transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        marginLeft: -DRAWER_WIDTH,
    },
    contentShift: {
        transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
        }),
        marginLeft: 0,
    },
    menuItem: {
        padding: theme.spacing(2),
        '&:hover': {
            color: '#540606',
        },
    },
    orthoresa: {
        fontFamily: 'Pacifico',
        marginRight: theme.spacing(3),
        fontSize: 30,
    },
});

const NavDrawer: React.FC<Props> = ({
    classes, location: { pathname }, theme, isAuthenticated, isOrtho,
    newPatient, newRdv, logout, history,
}) => {
    const [open, setOpen] = useState(false);

    const openDrawer = () => setOpen(true);
    const closeDrawer = () => setOpen(false);

    function deconnexion() {
        logout();
        history.push(routes.home);
    }

    return (
        <div className={classes.root}>
            <CssBaseline />
            <AppBar
                position="fixed"
                className={clsx(classes.appBar, {
                    [classes.appBarShift]: open,
                })}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        onClick={openDrawer}
                        edge="start"
                        className={clsx(classes.menuButton, open && classes.hide)}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography className={classes.orthoresa} noWrap>
                            Orthoresa
                    </Typography>
                    {isAuthenticated ? (
                        <Button
                            variant="contained"
                            className={classes.button}
                            onClick={deconnexion}
                        >
                                    Déconnexion
                        </Button>
                    ) : (
                        <ConnexionContainer />
                    )}
                </Toolbar>
            </AppBar>
            <Drawer
                className={classes.drawer}
                anchor="left"
                open={open}
                onClose={closeDrawer}
                classes={{
                    paper: classes.drawerPaper,
                }}
            >
                <div className={classes.drawerHeader}>
                    <IconButton onClick={closeDrawer}>
                        {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                    </IconButton>
                </div>
                <MenuList>
                    {!isAuthenticated ? (
                        <MenuItem
                            className={classes.menuItem}
                            onClick={closeDrawer}
                            component={Link}
                            to={routes.home}
                            selected={routes.home === pathname}
                        >
                            <ListItemIcon>
                                <HomeIcon />
                            </ListItemIcon>
                            Accueil
                        </MenuItem>
                    )
                        : (
                            <div>
                                <Divider />
                                {isOrtho
                                    ? (
                                        <OrthoMenu
                                            pathname={pathname}
                                            newPatient={newPatient}
                                            newRdv={newRdv}
                                            classes={classes}
                                            handleDrawerClose={closeDrawer}
                                        />
                                    )
                                    : (
                                        <PatientMenu
                                            pathname={pathname}
                                            classes={classes}
                                            handleDrawerClose={closeDrawer}
                                        />
                                    )}
                                <Divider />
                                <MenuItem
                                    className={classes.menuItem}
                                    onClick={closeDrawer}
                                    component={Link}
                                    to={routes.account}
                                    selected={routes.account === pathname}
                                >
                                    <ListItemIcon>
                                        <AccountCircleIcon />
                                    </ListItemIcon>
                                    Compte
                                </MenuItem>
                            </div>
                        )}
                </MenuList>
            </Drawer>
            <main
                className={clsx(classes.content, {
                    [classes.contentShift]: open,
                })}
            >
                <div className={classes.drawerHeader} />
            </main>
        </div>
    );
};

const mapStateToProps = (state: AppState) => ({
    isAuthenticated: state.authReducer.isAuthenticated,
    isOrtho: state.authReducer.isOrtho,
    newPatient: state.alerteReducer.newPatient,
    newRdv: state.alerteReducer.newRdv,
});

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, AppActions>) => ({
    logout: bindActionCreators(actionsAuth.logout, dispatch),
});

interface Props extends RouteComponentProps {
    logout: () => void,
    classes : {[key:string] : string},
    newPatient: number,
    newRdv: number,
    isAuthenticated: boolean,
    isOrtho: boolean
    theme: Theme,
}

// withRouter pour l'history
export default withRouter(connect(mapStateToProps, mapDispatchToProps)(withStyles(styles,
    { withTheme: true })(NavDrawer)));

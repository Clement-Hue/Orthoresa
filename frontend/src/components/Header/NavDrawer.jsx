import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Link, withRouter } from 'react-router-dom';
import clsx from 'clsx';
import {
    AppBar,
    Badge,
    Button,
    CssBaseline,
    Divider,
    Drawer,
    IconButton,
    ListItemIcon,
    MenuItem,
    MenuList,
    Toolbar,
    Typography,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import HomeIcon from '@material-ui/icons/Home';
import DateRangeIcon from '@material-ui/icons/DateRange';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import PeopleIcon from '@material-ui/icons/People';
import SettingsIcon from '@material-ui/icons/Settings';
import MenuIcon from '@material-ui/icons/Menu';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import * as actionsAuth from '#actions/auth';
import routes from '#components/Routes';
import { ConnexionModal } from '#components/Users';

const drawerWidth = 240;

const styles = (theme) => ({
    root: {
        display: 'flex',
    },
    appBar: {
        transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        zIndex: '1000',
        backgroundColor: '#FF7F50',
    },
    appBarShift: {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: drawerWidth,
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
        width: drawerWidth,
        flexShrink: 0,
    },
    drawerPaper: {
        width: drawerWidth,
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
        marginLeft: -drawerWidth,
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

class NavDrawer extends Component {
    constructor() {
        super();
        this.state = {
            open: false,
        };
    }

    /**
     * Permet la fermeture du menu drawer
     */
    handleDrawerOpen = () => {
        this.setState({ open: true });
    };

    /**
     * Permet l'ouverture du menu drawer
     */
    handleDrawerClose = () => {
        this.setState({ open: false });
    };

    /**
     * Déconnecte l'utilisateur lors du clique sur déconnexion et le renvoie
     * sur la page d'accueil
     */
    handleDeconnexion = () => {
        const { logout, history } = this.props;
        logout();
        history.push(routes.home);
    };


    /**
     * Menu affiché spécifique pour les patients
     */
    patientMenu = (props) => {
        const { pathname } = props;
        const { classes } = this.props;
        return (
            <MenuItem
                className={classes.menuItem}
                onClick={this.handleDrawerClose}
                component={Link}
                to={routes.rendezVous}
                selected={routes.rendezVous === pathname}
            >
                <ListItemIcon>
                    <DateRangeIcon />
                </ListItemIcon>
                Mes rendez-vous
            </MenuItem>
        );
    };

    /**
     * Menu affiché spécifique pour les orthos
     */
    orthoMenu = (props) => {
        const { pathname } = props;
        const { classes, newRdv, newPatient } = this.props;
        return (
            <div>
                <MenuItem
                    className={classes.menuItem}
                    onClick={this.handleDrawerClose}
                    component={Link}
                    to={routes.orthoPanel.agenda}
                    selected={routes.orthoPanel.agenda === pathname}
                >
                    <ListItemIcon>
                        <Badge badgeContent={newRdv} color="primary">
                            <DateRangeIcon />
                        </Badge>
                    </ListItemIcon>
                    Agenda
                </MenuItem>
                <MenuItem
                    className={classes.menuItem}
                    onClick={this.handleDrawerClose}
                    component={Link}
                    to={routes.orthoPanel.listePatient}
                    selected={routes.orthoPanel.listePatient === pathname}
                >
                    <ListItemIcon>
                        <Badge badgeContent={newPatient} color="secondary">
                            <PeopleIcon />
                        </Badge>
                    </ListItemIcon>
                    Liste des patients
                </MenuItem>
                <MenuItem
                    className={classes.menuItem}
                    onClick={this.handleDrawerClose}
                    component={Link}
                    to={routes.orthoPanel.parametre}
                    selected={routes.orthoPanel.parametre === pathname}
                >
                    <ListItemIcon>
                        <SettingsIcon />
                    </ListItemIcon>
                    Paramètres
                </MenuItem>
            </div>
        );
    };


    render() {
        const {
            classes, location: { pathname }, theme, isAuthenticated, isOrtho,
        } = this.props;
        const { open } = this.state;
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
                            onClick={this.handleDrawerOpen}
                            edge="start"
                            className={clsx(classes.menuButton, open && classes.hide)}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Typography className={classes.orthoresa} noWrap>
                            Orthoresa
                        </Typography>
                        {isAuthenticated
                            ? (
                                <Button
                                    variant="contained"
                                    className={classes.button}
                                    onClick={this.handleDeconnexion}
                                >
                                    Déconnexion
                                </Button>
                            )
                            : <ConnexionModal />}
                    </Toolbar>
                </AppBar>
                <Drawer
                    className={classes.drawer}
                    anchor="left"
                    open={open}
                    onClose={this.handleDrawerClose}
                    classes={{
                        paper: classes.drawerPaper,
                    }}
                >
                    <div className={classes.drawerHeader}>
                        <IconButton onClick={this.handleDrawerClose}>
                            {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                        </IconButton>
                    </div>
                    <MenuList>
                        {!isAuthenticated ? (
                            <MenuItem
                                className={classes.menuItem}
                                onClick={this.handleDrawerClose}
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
                                        ? <this.orthoMenu pathname={pathname} />
                                        : <this.patientMenu pathname={pathname} />}
                                    <Divider />
                                    <MenuItem
                                        className={classes.menuItem}
                                        onClick={this.handleDrawerClose}
                                        component={Link}
                                        to={routes.compte}
                                        selected={routes.compte === pathname}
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
    }
}

const mapStateToProps = (state) => ({
    isAuthenticated: state.authReducer.isAuthenticated,
    isOrtho: state.authReducer.isOrtho,
    newPatient: state.alerteReducer.newPatient,
    newRdv: state.alerteReducer.newRdv,
});

const mapDispatchToProps = (dispatch) => ({
    logout: () => dispatch(actionsAuth.logout()),
});

NavDrawer.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    logout: PropTypes.func.isRequired,
    history: PropTypes.objectOf(PropTypes.any).isRequired,
    newPatient: PropTypes.number.isRequired,
    newRdv: PropTypes.number.isRequired,
    location: PropTypes.shape({
        pathname: PropTypes.string,
    }).isRequired,
    theme: PropTypes.shape({
        direction: PropTypes.string,
    }).isRequired,
    isAuthenticated: PropTypes.bool.isRequired,
    isOrtho: PropTypes.bool.isRequired,
};

// withRouter pour l'history
export default withRouter(connect(mapStateToProps, mapDispatchToProps)(withStyles(styles,
    { withTheme: true })(NavDrawer)));

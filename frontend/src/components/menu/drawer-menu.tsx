import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
    Link, useNavigate, useLocation,
} from 'react-router-dom';
import clsx from 'clsx';
import {
    AppBar, Button, CssBaseline, Divider, Drawer, IconButton,
    ListItemIcon, MenuItem, MenuList, Toolbar, Typography, useTheme,
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import {
    Home, AccountCircle, Menu, ChevronLeft, ChevronRight,
} from '@mui/icons-material';
import { AppState, useAppDispatch } from 'store';
import routes from 'routes';
import { ConnexionContainer } from 'components/users';
import { Theme } from '@mui/material/styles';
import DoctorMenu from 'components/menu/doctor-menu';
import PatientMenu from 'components/menu/patient-menu';
import * as actionsAuth from '#actions/auth';

const DRAWER_WIDTH = 240;

const useStyles = makeStyles((theme: Theme) => ({
    root: {
        display: 'flex',
    },
    appBar: {
        transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        zIndex: 1000,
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
        backgroundColor: theme.palette.secondary.main,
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
}));

const DrawerMenu: React.FC<{}> = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const { pathname } = useLocation();
    const isAuthenticated = useSelector((state: AppState) => state.authReducer.isAuthenticated);
    const isDoctor = useSelector((state: AppState) => state.authReducer.isDoctor);
    const newPatient = useSelector((state: AppState) => state.alerteReducer.newPatient);
    const newRdv = useSelector((state: AppState) => state.alerteReducer.newRdv);
    const classes = useStyles();
    const dispatch = useAppDispatch();
    const logout = () => dispatch(actionsAuth.logout());
    const [open, setOpen] = useState(false);

    const openDrawer = () => setOpen(true);
    const closeDrawer = () => setOpen(false);

    const deconnexion = () => {
        logout();
        navigate(routes.home);
    };

    return (
        <div className={classes.root}>
            <CssBaseline />
            <AppBar
                color="primary"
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
                        <Menu />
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
                        {theme.direction === 'ltr' ? <ChevronLeft /> : <ChevronRight />}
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
                                <Home />
                            </ListItemIcon>
                            Accueil
                        </MenuItem>
                    )
                        : (
                            <div>
                                <Divider />
                                {isDoctor
                                    ? (
                                        <DoctorMenu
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
                                        <AccountCircle />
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

export default DrawerMenu;

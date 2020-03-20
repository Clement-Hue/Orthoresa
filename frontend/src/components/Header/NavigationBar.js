import React, {Component} from 'react';
import {connect} from 'react-redux'
import {Link, withRouter} from 'react-router-dom';
import routes from "../Routes";
import * as actions_auth from "../store/actions/auth"
import * as actions_alerte from "../store/actions/alerte"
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
    Typography
} from "@material-ui/core";
import {withStyles} from "@material-ui/core/styles";
import HomeIcon from '@material-ui/icons/Home';
import DateRangeIcon from '@material-ui/icons/DateRange';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import PeopleIcon from '@material-ui/icons/People';
import SettingsIcon from '@material-ui/icons/Settings';
import MenuIcon from '@material-ui/icons/Menu';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import ConnectModal from "../Users/ConnectModal"

const drawerWidth = 240;

const styles = theme => ({
    root: {
        display: 'flex',
    },
    appBar: {
        transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        zIndex: "1000",
        backgroundColor: "#FF7F50"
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
        backgroundColor: "#FF2F2F",
        '&:hover': {
            backgroundColor: "#FF8181",
        }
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
        backgroundColor: "#984141",
        color: "white",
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
        "&:hover": {
            color: "#540606"
        }
    },
    orthoresa: {
        fontFamily: "Pacifico",
        marginRight: theme.spacing(3),
        fontSize: 30
    }
});

class NavigationBar extends Component {
    constructor() {
        super();
        this.state = {
            open: false,
            timer: null
        }
    }

    /**
     * Permet la fermeture du menu drawer
     */
    handleDrawerOpen = () => {
        this.setState({open: true})
    };

    /**
     * Permet l'ouverture du menu drawer
     */
    handleDrawerClose = () => {
        this.setState({open: false})
    };

    /**
     * Déconnecte l'utilisateur lors du clique sur déconnexion et le renvoie
     * sur la page d'accueil
     */
    handleDeconnexion = () => {
        this.props.logout();
        this.props.history.push(routes.home)
    };

    /**
     * Demande au serveur si des patients sont non activé ou des nouveau
     * rendez-vous sont pris lors de la connexion
     * @param {object} prevProps
     */
    componentDidUpdate(prevProps) {
        if (this.props.is_ortho !== prevProps.is_ortho) {
            this.props.alert_nonActive_patient();
            this.props.alert_nonConfirme_rdv()
        }
    }

    /**
     * Arrête le timer
     */
    componentWillUnmount () {
        clearInterval(this.state.timer);
     }

    /**
     * Demande au serveur si des patients sont non activé ou des nouveau rendez-vous
     * sont pris lors du rafraichissement de page.
     * Check toutes les 10 minutes si de nouveaux patients ou rendez-vous ont été pris
     */
    componentDidMount() {
        const minutes = 60*1000
        this.props.alert_nonActive_patient();
        this.props.alert_nonConfirme_rdv()
        const timer = setInterval(() => {
            this.props.alert_nonActive_patient();
            this.props.alert_nonConfirme_rdv()
        },10*minutes)
        this.setState({
            timer
        })
    }

    /**
     * Menu affiché spécifique pour les patients
     */
    Patient_menu = (props) => {
        const {pathname} = props;
        const {classes} = this.props;
        return (
            <MenuItem className={classes.menuItem} onClick={this.handleDrawerClose} component={Link}
                      to={routes.rendezVous} selected={routes.rendezVous === pathname}>
                <ListItemIcon>
                    <DateRangeIcon/>
                </ListItemIcon>
                Mes rendez-vous
            </MenuItem>
        )
    };

    /**
     * Menu affiché spécifique pour les orthos
     */
    Ortho_menu = (props) => {
        const {pathname} = props;
        const {classes} = this.props;
        return (
            <div>
                <MenuItem className={classes.menuItem} onClick={this.handleDrawerClose} component={Link}
                          to={routes.Ortho_panel.agenda} selected={routes.Ortho_panel.agenda === pathname}>
                    <ListItemIcon>
                        <Badge badgeContent={this.props.new_rdv} color="primary">
                            <DateRangeIcon/>
                        </Badge>
                    </ListItemIcon>
                    Agenda
                </MenuItem>
                <MenuItem className={classes.menuItem} onClick={this.handleDrawerClose} component={Link}
                          to={routes.Ortho_panel.listePatient} selected={routes.Ortho_panel.listePatient === pathname}>
                    <ListItemIcon>
                        <Badge badgeContent={this.props.new_patient} color="secondary">
                            <PeopleIcon/>
                        </Badge>
                    </ListItemIcon>
                    Liste des patients
                </MenuItem>
                <MenuItem className={classes.menuItem} onClick={this.handleDrawerClose} component={Link}
                          to={routes.Ortho_panel.parametre} selected={routes.Ortho_panel.parametre === pathname}>
                    <ListItemIcon>
                        <SettingsIcon/>
                    </ListItemIcon>
                    Paramètres
                </MenuItem>
            </div>
        )
    };


    render() {
        const {classes, location: {pathname}, theme} = this.props;
        const {open} = this.state;
        return (
            <div className={classes.root}>
                <CssBaseline/>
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
                            <MenuIcon/>
                        </IconButton>
                        <Typography className={classes.orthoresa} noWrap>
                            Orthoresa
                        </Typography>
                        {this.props.isAuthenticated ?
                            <Button variant='contained' className={classes.button}
                                    onClick={this.handleDeconnexion}> Déconnexion</Button>
                            :
                            <ConnectModal/>
                        }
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
                            {theme.direction === 'ltr' ? <ChevronLeftIcon/> : <ChevronRightIcon/>}
                        </IconButton>
                    </div>
                    <MenuList>
                        {!this.props.isAuthenticated ?
                            <MenuItem className={classes.menuItem} onClick={this.handleDrawerClose} component={Link}
                                      to={routes.home} selected={routes.home === pathname}>
                                <ListItemIcon>
                                    <HomeIcon/>
                                </ListItemIcon>
                                Accueil
                            </MenuItem>

                            :

                            <div>
                                <Divider/>
                                {this.props.is_ortho ?
                                    <this.Ortho_menu pathname={pathname}/>
                                    :
                                    <this.Patient_menu pathname={pathname}/>
                                }
                                <Divider/>
                                <MenuItem className={classes.menuItem} onClick={this.handleDrawerClose} component={Link}
                                          to={routes.compte} selected={routes.compte === pathname}>
                                    <ListItemIcon>
                                        <AccountCircleIcon/>
                                    </ListItemIcon>
                                    Compte
                                </MenuItem>
                            </div>
                        }
                    </MenuList>
                </Drawer>
                <main
                    className={clsx(classes.content, {
                        [classes.contentShift]: open,
                    })}
                >
                    <div className={classes.drawerHeader}/>

                </main>
            </div>
        )
    }
}

const mapStateToProps = state => {
    return {
        isAuthenticated: state.authReducer.isAuthenticated,
        is_ortho: state.authReducer.is_ortho,
        new_patient: state.alerteReducer.new_patient,
        new_rdv: state.alerteReducer.new_rdv
    }
};

const mapDispatchToProps = dispatch => {
    return {
        logout: () => dispatch(actions_auth.logout()),
        alert_nonActive_patient: () => dispatch(actions_alerte.alert_nonActive_patient()),
        alert_nonConfirme_rdv: () => dispatch(actions_alerte.alert_nonConfirme_rdv())
    }
};

// withRouter pour l'history
export default withRouter(connect(mapStateToProps, mapDispatchToProps)
(withStyles(styles, {withTheme: true})(NavigationBar)))


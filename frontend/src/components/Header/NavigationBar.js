import React, { Component, lazy, Suspense} from 'react';
import {connect} from 'react-redux'
import { Link,withRouter } from 'react-router-dom';
import routes from "../Routes";
const ConnectModal = lazy(() => import("../Users/ConnectModal"))
import * as actions from "../store/actions/auth"
import clsx from 'clsx';
import {Drawer,CssBaseline,AppBar,Toolbar,Divider,IconButton,
     Typography, MenuList, MenuItem,Badge, ListItemIcon, Button 
} from "@material-ui/core";
import { withStyles } from "@material-ui/core/styles";
import HomeIcon from '@material-ui/icons/Home';
import DateRangeIcon from '@material-ui/icons/DateRange';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import PeopleIcon from '@material-ui/icons/People';
import SettingsIcon from '@material-ui/icons/Settings';
import MenuIcon from '@material-ui/icons/Menu';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';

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
      zIndex: "1000"
    },
    appBarShift: {
      width: `calc(100% - ${drawerWidth}px)`,
      marginLeft: drawerWidth,
      transition: theme.transitions.create(['margin', 'width'], {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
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
  });

class NavigationBar extends Component 
{
    constructor(){
        super()
        this.state = {
            open:false
        }
    }

    handleDrawerOpen = () => {
        this.setState({open:true})
      };
    
    handleDrawerClose = () => {
        this.setState({open:false})
    };


    /**
     * Déconnecte l'utilisateur lors du clique sur déconnexion et le renvoie
     * sur la page d'accueil
     */
    handleDeconnexion = () => {
        this.props.logout()
        this.props.history.push(routes.home)
    }

    /**
     * Demande au serveur si des patients sont non activé lors de la connexion 
     * @param {object} prevProps 
     */
    componentDidUpdate(prevProps){
        if (this.props.is_ortho != prevProps.is_ortho)
            this.props.alert_nonActive_patient()
    }

    /**
     * Demande au serveur si des patients sont non activé lors du rafraichissement de page
     */
    componentDidMount() {
        this.props.alert_nonActive_patient()
    }
    
    render(){
        const {classes,location:{pathname},theme} = this.props
        const {open} = this.state
        return(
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
                <Typography className="mr-3" variant="h6" noWrap>
                    Orthoresa
                </Typography>
                {this.props.isAuthenticated ?
                    <Button variant='contained' color="secondary" onClick={this.handleDeconnexion}> Déconnexion</Button>
                    :
                    <Suspense fallback={<div>Chargement...</div>}>
                        <ConnectModal />
                    </Suspense>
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
                  {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                </IconButton>
              </div>
              <MenuList>
                  <MenuItem className="py-3" onClick={this.handleDrawerClose} component={Link} to={routes.home} selected={routes.home === pathname}>
                      <ListItemIcon>
                            <HomeIcon/>
                      </ListItemIcon>
                    Accueil 
                  </MenuItem>
                  <Divider/>
                  {this.props.isAuthenticated ?
                  <>
                  {this.props.is_ortho ?
                  <>
                  <MenuItem className="py-3" onClick={this.handleDrawerClose} component={Link} to={routes.Ortho_panel.agenda} selected={routes.Ortho_panel.agenda === pathname}>
                      <ListItemIcon>
                            <DateRangeIcon/>
                      </ListItemIcon>
                    Agenda 
                  </MenuItem>
                  <MenuItem className="py-3" onClick={this.handleDrawerClose} component={Link} to={routes.Ortho_panel.listePatient} selected={routes.Ortho_panel.listePatient === pathname}>
                      <ListItemIcon>
                          {this.props.new_patient >0  ?
                            <Badge badgeContent={this.props.new_patient} color="primary">
                                <PeopleIcon/>
                            </Badge>
                            :
                            <PeopleIcon/>
                          }
                      </ListItemIcon>
                    Liste des patients 
                  </MenuItem>
                  <MenuItem className="py-3" onClick={this.handleDrawerClose} component={Link} to={routes.Ortho_panel.parametre} selected={routes.Ortho_panel.parametre === pathname}>
                      <ListItemIcon>
                        <SettingsIcon/>
                      </ListItemIcon>
                    Paramètres
                  </MenuItem>
                  </>
                  :
                  <MenuItem className="py-3" onClick={this.handleDrawerClose} component={Link} to={routes.rendezVous} selected={routes.rendezVous === pathname}>
                      <ListItemIcon>
                            <DateRangeIcon/>
                      </ListItemIcon>
                   Prendre rendez-vous 
                  </MenuItem>
                  }
                  <Divider/>
                  <MenuItem className="py-3" onClick={this.handleDrawerClose} component={Link} to={routes.compte} selected={routes.compte === pathname}>
                      <ListItemIcon>
                        <AccountCircleIcon/>
                      </ListItemIcon>
                    Compte 
                  </MenuItem>
                  </>
                  :""}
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
        )
    }
}

const mapStateToProps = state => {
    return {
      isAuthenticated: state.isAuthenticated,
      is_ortho: state.is_ortho,
      new_patient : state.new_patient
    }
}

const mapDispatchToProps = dispatch => {
    return {
      logout: () => dispatch(actions.logout()),
      alert_nonActive_patient: () => dispatch(actions.alert_nonActive_patient())
    }
}
  
// withRouter pour l'history
export default withRouter(connect(mapStateToProps,mapDispatchToProps )
(withStyles(styles, { withTheme: true })(NavigationBar)))


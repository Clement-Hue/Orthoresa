import React, {Component, lazy, Suspense} from 'react';
import {BrowserRouter as Router, Route, Switch} from "react-router-dom";
import {CircularProgress} from "@material-ui/core"
import NavDrawer from "./Header/NavigationBar"
import {HomePage, NotFoundPage} from "./Pages/"
import ResetPasswordPage from './Users/ResetPasswordPage'
import {withSnackbar} from 'notistack';
import {connect} from 'react-redux'
import routes from "./Routes";
import TokenStorage from "Components/store/tokenStorage"
import * as actions_auth from "./store/actions/auth"
import * as actions_alerte from "./store/actions/alerte"

// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./Ortho_panel/Agenda/AgendaPage'));
const listePatientPage = lazy(() => import('./Ortho_panel/Liste_patient/listePatientPage'));
const ParametrePage = lazy(() => import('./Ortho_panel/Parametre/parametre'));
const ListeRdvPage = lazy(() => import('./Patient/ListeRdvPage'));
const ComptePage = lazy(() => import("./Users/ComptePage"));

const loc = window.location
const token = TokenStorage.getToken()
let wsStart = "ws://"  
if (loc.protocol === "https:"){
    wsStart = "wss://"
}
let endpoint = wsStart + loc.host + loc.pathname
if (process.env.NODE_ENV === "development"){ // connect au port 8000 en dev
    endpoint = process.env.REACT_APP_WEBSOCKET
}

class App extends Component {
    constructor() {
        super();
        this.state={
            auto_update: null,
            socket: null
        }
    }
    timeout = 250


    connect = () => {
        const socket = new WebSocket(endpoint ,`${token}`)
        let connectInterval;

        // websocket onopen event listener
        socket.onopen = (e) => {
            console.log("connecté",e);

            this.setState({ socket });
            const data = {
                connected: true,
                message:"salut"
            }
            this.state.socket.send( JSON.stringify(data))
            this.state.socket.onmessage = (event) => {
                console.log(JSON.parse(event.data))
            }

            this.timeout = 250; // reset timer to 250 on open of websocket connection 
            clearTimeout(connectInterval); // clear Interval on on open of websocket connection
        };

        // websocket onclose event listener
        socket.onclose = e => {
            console.log(
                `Socket fermé. Essaie de reconnection dans  ${Math.min(
                    10000 / 1000,
                    (2* this.timeout) / 1000
                )} secondes.`,
                e.reason
            );

            this.timeout += this.timeout; //increment retry interval
            connectInterval = setTimeout(this.check, Math.min(10000, this.timeout)); //call check function after timeout
        };

        // websocket onerror event listener
        socket.onerror = error => {
            console.error(
                "le socket a rencontré une erreur: ",
                error.message,
                "fermeture du socket"
            );

            socket.close();
        };
    };

    /**
     * utilited by the @function connect to check if the connection is close, if so attempts to reconnect
     */
    check = () => {
        const { socket } = this.state;
        if (!socket || socket.readyState === WebSocket.CLOSED) 
            this.connect(); //check if websocket instance is closed, if so call `connect` function.
    };

    /**
     * Route pour les utilisateurs authentifié
     */
    AuthenticateRoute = ({component: Componenent, ...rest}) => (
        <Route {...rest} render={props => (
            this.props.isAuthenticated === true ?
                <Componenent {...props} />
                : <NotFoundPage/>
        )}/>
    );

    /**
     * Route pour les utilisateurs authentifié et orthophoniste
     */
    OrthoRoute = ({component: Componenent, ...rest}) => {
        return (
            <Route {...rest} render={props => (
                (this.props.isAuthenticated && this.props.is_ortho) ?
                    <Componenent {...props} />
                    : <NotFoundPage/>
            )}/>
        )
    };

    /**
     * Spinner de chargement des pages
     */
    loadingPage = () => (
        <div className="d-flex py-5 justify-content-center"><CircularProgress/></div>
    );

    /**
     * Demande au serveur si des patients sont non activé ou des nouveau
     * rendez-vous sont pris lors de la connexion
     * Envoie une notification lorsqu'il y'a un nouveau patient ou rendez-vous
     */
    componentDidUpdate(prevProps, prevState, snapshot) {
        if (this.props.is_ortho !== prevProps.is_ortho) {
            this.props.load_nb_newPatient();
            this.props.load_nb_newRdv()
        }
        if (prevProps.new_patient < this.props.new_patient){
            this.props.enqueueSnackbar("Vous avez de nouveaux patients non activé", {
                variant: "info",
                persist: true
            })
        }
        if (prevProps.new_rdv < this.props.new_rdv){
            this.props.enqueueSnackbar("Vous avez de nouveaux rendez-vous non confirmé", {
                variant: "info",
                persist: true
            })
        }
    }


    /**
     * Arrête le timer
     */
    componentWillUnmount() {
        clearInterval(this.state.auto_update);
    }

    /**
     * Auto-connect au rafraichissement de page.
     * Demande au serveur si des patients sont non activé ou des nouveau rendez-vous
     * sont pris lors du rafraichissement de page si l'utilisateur est une ortho.
     * Check toutes les 10 minutes si de nouveaux patients ou rendez-vous ont été pris,
     * si oui alors émet un signal à la page agenda et la page liste des patients
     */
    componentDidMount() {
        this.connect()


        const minutes = 60 * 1000;
        this.props.autoLogin();
        this.props.load_nb_newPatient();
        this.props.load_nb_newRdv();
        const auto_update = setInterval(() => {
            this.props.load_nb_newPatient().then(prev_nbPatient => {
                if (this.props.new_patient !== prev_nbPatient){
                    this.props.patient_must_refresh()
                }
            })
            this.props.load_nb_newRdv().then(prev_nbRdv => {
                if (this.props.new_rdv !== prev_nbRdv){
                    this.props.agenda_must_refresh()
                }
            })
        }, 10*minutes );
        this.setState({
            auto_update
        })
    }


    render() {
        return (
            <Router>
                <NavDrawer/>
                <Suspense fallback={<this.loadingPage/>}>
                    <Switch>
                        <Route path={routes.home} exact component={HomePage}/>
                        <this.OrthoRoute path={routes.Ortho_panel.agenda} component={AgendaPage}/>
                        <this.OrthoRoute path={routes.Ortho_panel.listePatient} component={listePatientPage}/>
                        <this.OrthoRoute path={routes.Ortho_panel.parametre} component={ParametrePage}/>
                        <this.AuthenticateRoute path={routes.rendezVous} component={ListeRdvPage}/>
                        <this.AuthenticateRoute path={routes.compte} component={ComptePage}/>
                        <Route path={routes.resetPassword} component={ResetPasswordPage}/>
                        <Route component={NotFoundPage}/>
                    </Switch>
                </Suspense>
            </Router>
        );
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
        autoLogin: () => dispatch(actions_auth.autoLogin()),
        load_nb_newPatient: () => dispatch(actions_alerte.load_nb_newPatient()),
        load_nb_newRdv: () => dispatch(actions_alerte.load_nb_newRdv()),
        agenda_must_refresh: () => dispatch(actions_alerte.agenda_must_refresh()),
        patient_must_refresh: () => dispatch(actions_alerte.patient_must_refresh())
    }
};


export default connect(mapStateToProps, mapDispatchToProps)(withSnackbar(App));
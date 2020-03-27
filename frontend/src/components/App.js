import React, {Component, lazy, Suspense} from 'react';
import {BrowserRouter as Router, Route, Switch} from "react-router-dom";
import {CircularProgress} from "@material-ui/core"
import NavDrawer from "./Header/NavigationBar"
import {HomePage, NotFoundPage} from "./Pages/"
import ResetPasswordPage from './Users/ResetPasswordPage'
import {withSnackbar} from 'notistack';
import {connect} from 'react-redux'
import routes from "./Routes";
import * as actions_auth from "./store/actions/auth"
import * as actions_alerte from "./store/actions/alerte"

// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./Ortho_panel/Agenda/AgendaPage'));
const listePatientPage = lazy(() => import('./Ortho_panel/Liste_patient/listePatientPage'));
const ParametrePage = lazy(() => import('./Ortho_panel/Parametre/parametre'));
const ListeRdvPage = lazy(() => import('./Patient/ListeRdvPage'));
const ComptePage = lazy(() => import("./Users/ComptePage"));

class App extends Component {

    socket_listener(socket){
        socket.onmessage = e => {
            const data = JSON.parse(e.data);
            const event = data.event
            console.log(data)
            if (event === "RDV_CANCELED"){
                this.props.newRdv_minus_one()
                //this.delete_event(data.rdv_id,"rdv")
            }
            else if (event === "RDV_CREATED"){
                this.props.newRdv_plus_one()
                this.props.enqueueSnackbar("Vous avez de nouveaux rendez-vous non confirmé", {
                    variant: "info",
                    persist: true
                })
                //this.ajout_event(data,"rdv")
            }
            else if (event === "NEW_PATIENT"){
                this.props.newPatient_plus_one();
                this.props.enqueueSnackbar("Vous avez de nouveaux patients non activé", {
                    variant: "info",
                    persist: true
                })
            }
        }
    }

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
        if (prevProps.socket === null){
            this.socket_listener(this.props.socket)
        }
    }


    /**
     * Auto-connect au rafraichissement de page.
     * Demande au serveur si des patients sont non activé ou des nouveau rendez-vous
     * sont pris lors du rafraichissement de page si l'utilisateur est une ortho.
     * Listen le socket
     */
    componentDidMount() {
        this.props.autoLogin()
        this.props.load_nb_newPatient();
        this.props.load_nb_newRdv();
        if (this.props.socket !== null){
            this.socket_listener(this.props.socket)
        }
    }


    render() {
        return (
            <Router>
                <NavDrawer />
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
        new_rdv: state.alerteReducer.new_rdv,
        socket: state.authReducer.socket
    }
};

const mapDispatchToProps = dispatch => {
    return {
        autoLogin: () => dispatch(actions_auth.autoLogin()),
        load_nb_newPatient: () => dispatch(actions_alerte.load_nb_newPatient()),
        load_nb_newRdv: () => dispatch(actions_alerte.load_nb_newRdv()),
        newRdv_plus_one: () => dispatch(actions_alerte.newRdv_plus_one()),
        newRdv_minus_one: () => dispatch(actions_alerte.newRdv_minus_one()),
        newPatient_plus_one: () => dispatch(actions_alerte.newPatient_plus_one())
    }
};


export default connect(mapStateToProps, mapDispatchToProps)(withSnackbar(App));
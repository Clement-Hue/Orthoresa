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
import UIfx from 'uifx'; 
import notifSound from "./notif.mp3"

const notif = new UIfx(
    notifSound,
    {
      volume: 0.8, // number between 0.0 ~ 1.0
      throttleMs: 100
    }
  )

// importe les modules dynamiquements (split de bundel)
const AgendaPage = lazy(() => import('./Ortho_panel/Agenda/AgendaPage'));
const listePatientPage = lazy(() => import('./Ortho_panel/Liste_patient/listePatientPage'));
const ParametrePage = lazy(() => import('./Ortho_panel/Parametre/parametre'));
const ListeRdvPage = lazy(() => import('./Patient/ListeRdvPage'));
const ComptePage = lazy(() => import("./Users/ComptePage"));

class App extends Component {
    constructor() {
        super();
        this.state={
            auto_update: null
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
            notif.play()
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
        }, 1*minutes );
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
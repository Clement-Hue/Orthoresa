import React, {Component, Suspense, lazy } from 'react';
import {BrowserRouter as Router, Route ,Switch} from "react-router-dom";
import {CircularProgress} from "@material-ui/core"
import NavDrawer from "./Header/NavigationBar"
import {NotFoundPage} from "./Pages/"

import {connect} from 'react-redux'
import routes from "./Routes";
import * as actions_auth from "./store/actions/auth"


// importe les modules dynamiquements (split de bundel)
const HomePage = lazy(() => import("./Pages/HomePage"))
const AgendaPage = lazy(() => import('./Ortho_panel/Agenda/AgendaPage'))
const listePatientPage = lazy(() => import('./Ortho_panel/Liste_patient/listePatientPage'))
const ParametrePage = lazy(() => import('./Ortho_panel/Parametre/parametre'))
const ListeRdvPage = lazy(() => import('./Patient/ListeRdvPage'))
const ResetPasswordPage = lazy(() => import('./Users/ResetPasswordPage'))
const ComptePage = lazy(() => import("./Users/ComptePage"))

class App extends Component 
{
    /**
     * Route pour les utilisateurs authentifié
     */
    AuthenticateRoute = ({component: Componenent, ...rest}) => (
        <Route {...rest} render={props=>(
            this.props.isAuthenticated === true ? 
            <Componenent {...props} />
            : <NotFoundPage />
        )} />
    ) 

    /**
     * Route pour les utilisateurs authentifié et orthophoniste
     */
    OrthoRoute = ({component: Componenent, ...rest}) => {
        return (
        <Route {...rest} render={props=>(
            (this.props.isAuthenticated  && this.props.is_ortho) ?
            <Componenent {...props} />
            : <NotFoundPage />
        )} />
        )
    } 

    /**
     * Spinner de chargement des pages
     */
    loadingPage = () => (
        <div className="d-flex py-5 justify-content-center"><CircularProgress/> </div>
    )

    componentDidMount(){
        this.props.autoLogin()
    }


    render()
    {
        return (
        <Router> 
            <NavDrawer/>
                <Suspense fallback={<this.loadingPage/>}>
                    <Switch >  
                        <Route  path={routes.home} exact component={HomePage} />
                        <this.OrthoRoute  path={routes.Ortho_panel.agenda} component={AgendaPage} />
                        <this.OrthoRoute  path={routes.Ortho_panel.listePatient} component={listePatientPage} />
                        <this.OrthoRoute  path={routes.Ortho_panel.parametre} component={ParametrePage} />
                        <this.AuthenticateRoute  path={routes.rendezVous} component={ListeRdvPage} />
                        <this.AuthenticateRoute  path={routes.compte} component={ComptePage} />
                        <Route  path={routes.resetPassword} component={ResetPasswordPage} />
                        <Route  component={NotFoundPage} />
                    </Switch>
                </Suspense>
        </Router>
        );
    }
}

const mapStateToProps = state => {
  return {
    isAuthenticated: state.authReducer.isAuthenticated,
    is_ortho: state.authReducer.is_ortho
  }
}

const mapDispatchToProps = dispatch => {
    return {
        autoLogin: () => dispatch(actions_auth.autoLogin())
    }
}


export default connect(mapStateToProps,mapDispatchToProps )(App);
import React, {Component, Suspense, lazy } from 'react';
import {BrowserRouter as Router, Route ,Switch} from "react-router-dom";
import {Spinner } from 'react-bootstrap';

// importe les modules dynamiquements (split de bundel)
const HomePage = lazy(() => import("./Pages/HomePage"))
const AgendaPage = lazy(() => import('./Ortho_panel/Agenda/AgendaPage'))
const listePatientPage = lazy(() => import('./Ortho_panel/Liste_patient/listePatientPage'))
const ParametrePage = lazy(() => import('./Ortho_panel/Parametre/parametre'))
const Calendrier = lazy(() => import('./Calendrier/Calendrier'))
const ResetPasswordPage = lazy(() => import('./Users/ResetPasswordPage'))
const ComptePage = lazy(() => import("./Users/ComptePage"))
import Header from "./Header/Header"
import {NotFoundPage} from "./Pages/"

import {connect} from 'react-redux'
import routes from "./Routes";
import * as actions from "./store/actions/auth"
import SecureLS from 'secure-ls';


class App extends Component 
{
    AuthenticateRoute = ({component: Componenent, ...rest}) => (
        <Route {...rest} render={props=>(
            this.props.isAuthenticated === true ? 
            <Componenent {...props} />
            : <NotFoundPage />
        )} />
    ) 

    OrthoRoute = ({component: Componenent, ...rest}) => {
        let ls = new SecureLS()
        const is_ortho = ls.get("role") === "orthophoniste"
        return (
        <Route {...rest} render={props=>(
            (this.props.isAuthenticated === true && is_ortho) ?
            <Componenent {...props} />
            : <NotFoundPage />
        )} />
        )
    } 

    loadingPage = () => (
        <div className="d-flex py-5 justify-content-center"><Spinner animation="border"/> </div>
    )

    componentDidMount(){
        this.props.autoLogin()
    }


    render()
    {
        return (
        <Router> 
            <Header />
            <Suspense fallback={<this.loadingPage/>}>
                <Switch >  
                    <Route  path={routes.home} exact component={HomePage} />
                    <this.OrthoRoute  path={routes.Ortho_panel.agenda} component={AgendaPage} />
                    <this.OrthoRoute  path={routes.Ortho_panel.listePatient} component={listePatientPage} />
                    <this.OrthoRoute  path={routes.Ortho_panel.parametre} component={ParametrePage} />
                    <this.AuthenticateRoute  path={routes.rendezVous} component={Calendrier} />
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
    isAuthenticated: state.isAuthenticated,
    is_ortho: state.is_ortho
  }
}

const mapDispatchToProps = dispatch => {
    return {
        autoLogin: () => dispatch(actions.autoLogin())
    }
}


export default connect(mapStateToProps,mapDispatchToProps )(App);
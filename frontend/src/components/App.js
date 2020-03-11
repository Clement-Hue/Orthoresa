import React, {Component, Suspense, lazy } from 'react';
import {BrowserRouter as Router, Route ,Switch} from "react-router-dom";
import {CircularProgress} from "@material-ui/core"

// importe les modules dynamiquements (split de bundel)
const HomePage = lazy(() => import("./Pages/HomePage"))
const AgendaPage = lazy(() => import('./Ortho_panel/Agenda/AgendaPage'))
const listePatientPage = lazy(() => import('./Ortho_panel/Liste_patient/listePatientPage'))
const ParametrePage = lazy(() => import('./Ortho_panel/Parametre/parametre'))
const ListeRdvPage = lazy(() => import('./Patient/ListeRdvPage'))
const ResetPasswordPage = lazy(() => import('./Users/ResetPasswordPage'))
const ComptePage = lazy(() => import("./Users/ComptePage"))
import NavDrawer from "./Header/NavigationBar"
import {NotFoundPage} from "./Pages/"

import {connect} from 'react-redux'
import routes from "./Routes";
import * as actions from "./store/actions/auth"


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
        return (
        <Route {...rest} render={props=>(
            (this.props.isAuthenticated  && this.props.is_ortho) ?
            <Componenent {...props} />
            : <NotFoundPage />
        )} />
        )
    } 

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
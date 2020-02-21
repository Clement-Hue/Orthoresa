import React, { Component } from 'react';
import {BrowserRouter as Router, Route ,Switch } from "react-router-dom";

import {AgendaPage,listePatientPage,ParametrePage} from "./Ortho_panel/";
import {HomePage,NotFoundPage} from "./Pages/";
import ResetPasswordPage from "./Users/ResetPasswordPage";
import Header from "./Header/Header";
import Calendrier from "./Calendrier/Calendrier";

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

    componentDidMount(){
        this.props.autoLogin()
    }


    render()
    {
        return (
        <Router> 
            <Header />
            <Switch >  
                <Route  path={routes.home} exact component={HomePage} />
                <this.OrthoRoute  path={routes.Ortho_panel.agenda} component={AgendaPage} />
                <this.OrthoRoute  path={routes.Ortho_panel.listePatient} component={listePatientPage} />
                <this.OrthoRoute  path={routes.Ortho_panel.parametre} component={ParametrePage} />
                <this.AuthenticateRoute  path={routes.rendezVous} component={Calendrier} />
                <Route  path={routes.resetPassword} component={ResetPasswordPage} />
                <Route  component={NotFoundPage} />
            </Switch>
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
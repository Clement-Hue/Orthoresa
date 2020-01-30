import React, { Component } from 'react';
import {BrowserRouter as Router, Route ,Switch ,Redirect} from "react-router-dom";

import AgendaPage from "./Ortho_panel/Agenda/AgendaPage";
import HomePage from "./Pages/HomePage";
import ResetPasswordPage from "./Users/ResetPasswordPage";
import NotFoundPage from './Pages/Error404';
import Header from "./Header/Header";
import Calendrier from "./Calendrier/Calendrier";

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

    OrthoRoute = ({component: Componenent, ...rest}) => (
        <Route {...rest} render={props=>(
            (this.props.isAuthenticated === true  & this.props.is_ortho === true )?
            <Componenent {...props} />
            : <NotFoundPage />
        )} />
    ) 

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
                <Route  path={routes.Ortho_panel.agenda} component={AgendaPage} />
                <Route  path={routes.rendezVous} component={Calendrier} />
                <Route  path={routes.resetPassword} component={ResetPasswordPage} />
                <Route  component={NotFoundPage} />
            </Switch>
        </Router>
        );
    }
}

const mapStateToProps = state => {
  return {
    isAuthenticated: state.token !== null,
    is_ortho: state.is_ortho
  }
}

const mapDispatchToProps = dispatch => {
    return {
        autoLogin: () => dispatch(actions.autoLogin())
    }
}


export default connect(mapStateToProps,mapDispatchToProps )(App);
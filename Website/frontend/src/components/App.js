import React, { Component } from 'react';
import {BrowserRouter as Router, Route ,Switch} from "react-router-dom";

import Agenda from "./Ortho_panel/Agenda/Agenda";
import Home from "./Pages/Home";
import NotFoundPage from './Pages/Error404';
import Header from "./Header/Header";
import Calendrier from "./Calendrier/Calendrier";

import {connect} from 'react-redux'
import * as actions from "./store/actions/auth"
import routes from "./Routes";



class App extends Component 
{
  componentDidMount() {
    this.props.onTryAutoSignup();
  }
  render()
  {
    return (
      <Router>
        <Header/>
          <Switch {...this.props}>  
            <Route  path={routes.home} exact component={Home} />
            <Route  path={routes.Ortho_panel.agenda} component={Agenda} />
            <Route  path={routes.rendezVous} component={Calendrier} />
            <Route  component={NotFoundPage} />
          </Switch>
      </Router>
    );
  }
}

const mapStateToProps = state =>{
  return {
    isAuthenticated: state.token !== null,
  }
}

const mapDispatchToProps = dispatch =>{
  return {
    onTryAutoSignup: () => dispatch(actions.authCheckState())
  }
}

export default connect(mapStateToProps,mapDispatchToProps)(App);


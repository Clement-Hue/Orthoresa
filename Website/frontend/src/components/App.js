import React, { Component } from 'react';
import {BrowserRouter as Router, Route ,Switch} from "react-router-dom";

import Agenda from "./Ortho_panel/Agenda";
import Home from "./Pages/Home";
import NotFoundPage from './Pages/Error404';
import Header from "./Header/Header";
import Calendrier from "./Calendrier/Calendrier";
import "../css/base.css";


import routes from "./Routes";



class App extends Component 
{
  render()
  {
    return (
      <Router>
        <Header/>
        <Switch>  
          <Route  path={routes.home} exact component={Home} />
          <Route  path={routes.Ortho_panel.agenda} component={Agenda} />
          <Route  path={routes.rendezVous} component={Calendrier} />
          <Route  component={NotFoundPage} />
        </Switch>
      </Router>
    );
  }
}

export default App;


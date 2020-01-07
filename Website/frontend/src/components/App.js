import React, { Component } from 'react';
import {BrowserRouter, Route ,Switch} from "react-router-dom";
import Agenda from "./Ortho_panel/Agenda";
import Home from "./Pages/Home";
import NotFoundPage from './Pages/Error404';
import Header from "./Header/Header";
import "../css/base.css";
import ReactDOM from "react-dom";

import routes from "./Routes";



class App extends Component 
{
  render()
  {
    console.log(routes)
    return (
      <div>
        <Header/>
      <BrowserRouter>
        <Switch>  
          <Route  path={routes.home} exact component={Home} />
          <Route  path={routes.Ortho_panel.agenda} component={Agenda} />
          <Route  component={NotFoundPage} />
        </Switch>
      </BrowserRouter>
      </div>
    );
  }
}

export default App;


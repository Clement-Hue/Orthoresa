import React, { Component } from 'react';
import {BrowserRouter, Route ,Switch} from "react-router-dom";
import Agenda from "./Ortho_panel/Agenda";
import Home from "./Pages/Home";
import NotFoundPage from './Pages/Error404';
import Header from "./Header/Header";
import "../css/base.css";
import ReactDOM from "react-dom";



class App extends Component 
{
  render()
  {
    return (
      <div>
        <Header/>
      <BrowserRouter>
        <Switch>  
          <Route  path='/'  exact component={Home} />
          <Route  path='/panel/Agenda' component={Agenda} />
          <Route  component={NotFoundPage} />
        </Switch>
      </BrowserRouter>
      </div>
    );
  }
}

export default App;


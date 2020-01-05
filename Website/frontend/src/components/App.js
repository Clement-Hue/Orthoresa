import React, { Component } from 'react';
import {BrowserRouter, Route ,Switch} from "react-router-dom";
import Agenda from "./Agenda";
import Home from "./Home";
import NotFoundPage from './NotFoundPage';
import ReactDOM from "react-dom";



class App extends Component 
{
  render()
  {
    return (
      <BrowserRouter>
        <Switch>  
          <Route  path='/'  exact component={Home} />
          <Route  path='/panel/agenda' component={Agenda} />
          <Route  component={NotFoundPage} />
        </Switch>
      </BrowserRouter>

    );
  }
}

export default App;


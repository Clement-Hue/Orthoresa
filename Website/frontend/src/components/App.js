import React, { Component } from 'react';
import {BrowserRouter, Route} from "react-router-dom";
import Agenda from "./Agenda";
import Home from "./Home";
import ReactDOM from "react-dom";



class App extends Component 
{
  render()
  {
    return (
      <BrowserRouter>
        <Route path='/' component={Home} />
        <Route path='/agenda' component={Agenda} />
      
      </BrowserRouter>

    );
  }
}

export default App;


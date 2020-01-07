import React, { Component } from 'react';
import ReactDOM from "react-dom";

import Plage_horaire from "./Plage_horaire";



class Agenda extends Component 
{
  render()
  {
    return (
      <div>   
        <Plage_horaire/>
      </div>
    );
  }
}

export default Agenda;


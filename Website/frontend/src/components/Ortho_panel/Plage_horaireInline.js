import React, { Component } from 'react';
import ReactDOM from "react-dom";



class Plage_horaireInline extends Component 
{
  render()
  {
    const {plage_horaire} = this.props;
    return (
        <div>
            <p> plage horaire dù  {plage_horaire.jour} début: {plage_horaire.debut} fin: {plage_horaire.fin} </p>
        </div>
    );
  }
}

export default Plage_horaireInline;

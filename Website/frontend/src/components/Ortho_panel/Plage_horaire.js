import React, { Component } from 'react';
import axios from 'axios';
import cookie from 'react-cookies';
import ReactDOM from "react-dom";
import Plage_horaireInline from './Plage_horaireInline';
import Plage_horaireCreate from "./Plage_horaireCreate";


class Plage_horaire extends Component 
{
  state = {
    plage_horaire: []
  }
  load_PlageHoraire()
  {
    const options = {
      url: "/api/panel/Agenda", 
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
    };
    
    axios(options)
      .then(response => {
        this.setState({
          plage_horaire : response.data,
        })
      }).catch(error => {
        console.log("error",error);
      });
  }

  handleNewPlage = (plageHoraire_item) => {
    let {plage_horaire} = this.state
    plage_horaire.push(plageHoraire_item)
    this.setState({
      plage_horaire: plage_horaire 
    })
  }
  


  componentDidMount()
  {
    this.setState({
      plage_horaire: []
    })
    this.load_PlageHoraire()
  }

  render()
  {
    const {plage_horaire} = this.state;
    const csrfToken = cookie.load('csrftoken')
    let Liste_plageHoraire = plage_horaire.map((plageHoraire_item) =>
    {
      return ( <Plage_horaireInline plage_horaire = {plageHoraire_item} /> )
    })
    return (
        <div>
          {plage_horaire.length > 0 ? Liste_plageHoraire
           :<p> Pas de plage horaire disponible</p> }
          <div className='my-5'>

            {(csrfToken !== undefined && csrfToken !== null) ? 
              <Plage_horaireCreate newPlageHoraire_created = {this.handleNewPlage}  /> 
           : "" }

          </div>
        </div>
    );
  }
}

export default Plage_horaire;

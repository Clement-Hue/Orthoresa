import React, { Component } from 'react';
import axios from 'axios';
import cookie from 'react-cookies';
import ReactDOM from "react-dom";
import Plage_horaireInline from './Plage_horaireInline';



class Plage_horaire extends Component 
{
  load_PlageHoraire()
  {
    const options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    };
    
    axios(options)
      .then(response => {
        console.log('data',response.data);
      }).catch(error => {
        console.log("error",error);
      });
  }

  Create_PlageHoraire()
  {
    const csrfToken = cookie.load('csrftoken')
    if (csrfToken == undefined)
      return
    const options = {
      url: "/api/panel/Agenda", 
      method: 'Post',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken
      },
      data: {
          jour: null,
          debut: null,
          fin: null,
          ortho: null
      },
      withCredentials : true
    };
    
    axios(options)
      .then(response => {
        console.log('data',response.status);
      }).catch(error => {
        console.log("error",error);
      });
  }

  componentDidMount()
  {
    this.load_PlageHoraire()
  }
  render()
  {
    return (
        <div>
            <Plage_horaireInline '/>
        </div>
    );
  }
}

export default Plage_horaire;

import React, { Component } from 'react';
import ReactDOM from "react-dom";
import axios from 'axios';
import cookie from 'react-cookies';


class Plage_horaireCreate extends Component 
{
    state = {
        jour : null,
        debut : null,
        fin : null
    }
    Create_PlageHoraire(param)
    {
      const csrfToken = cookie.load('csrftoken')
      if (csrfToken == undefined)
        return
      const options = {
        url: "/api/panel/Agenda", 
        method: 'POST',
        withCredentials : true,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json;charset=UTF-8',
          'X-CSRFToken': csrfToken
        },
        data: param 
      };
      
      axios(options)
        .then(response => {
          if (this.props.newPlageHoraire_created){
            this.props.newPlageHoraire_created(response.data)
          }
  
        }).catch(error => {
          console.log("error",error);
        });
    }

    handleSubmit = (event) => {
        let data = this.state
        event.preventDefault();
        console.log(data)
        this.Create_PlageHoraire(data)
    }

    handleInputChange = (event) =>{
        event.preventDefault();
        //console.log(event.target.name,event.target.value)
        this.setState({
            [event.target.name] : event.target.value
        })
    }
  render()
  {
    return (
        <div>
            <form onSubmit={this.handleSubmit}>
                <div className='form-group'>
                    <label htmlFor='jour' >Entrez une date</label>
                    <input type='date' id='jour' name='jour' className='form-conttrol' onChange={this.handleInputChange} />
                </div>
                <div className='form-group'>
                    <label htmlFor='debut' >Entrez une heure de début</label>
                    <input type='time' id='debut' name='debut' className='form-conttrol' onChange={this.handleInputChange}  />
                </div>
                <div className='form-group'>
                    <label htmlFor='fin' >Entrez une heure de fin</label>
                    <input type='time' id='fin' name='fin' className='form-conttrol' onChange={this.handleInputChange}  />
                </div>
                <button className="btn btn-primary"> Enregistrer</button>

            </form>
        </div>
    );
  }
}

export default Plage_horaireCreate;

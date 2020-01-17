import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import ReactDOM from "react-dom";



class NotFoundPage extends Component 
{
  render()
  {
    return (
        <div>
          <img src={require('./img/logo404.jpg')}  alt=""/>
        <p>Page non trouvé <br></br> 
          <Link to="/"> Retour à l'accueil </Link>
        </p>
        </div>
    );
  }
}

export default NotFoundPage;

import React, { Component } from 'react';
import ReactDOM from "react-dom";



class Navbar extends Component 
{

  render()
  {
    return (
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
    <a className="navbar-brand" href="{% url 'home' %}">Accueil</a>
    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div className="navbar-nav">
        <a className="nav-item nav-link " href="{% url 'calendrier' %}">Rendez vous <span className="sr-only">(current)</span></a>
            <div className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                Panel 
            </a>
            <div className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                <a className="dropdown-item" href="{% url 'liste_patient' %}">Liste des patients</a>
                <a className="dropdown-item" href="{% url 'agenda' %}">Agenda</a>
            </div>
            </div>


        <a className="nav-item nav-link" href="{% url 'Deconnexion' %}">Déconnexion</a>


        <a className="nav-item nav-link " href="{% url 'Connexion' %}">Connexion</a>
        <a className="nav-item nav-link " href="{% url 'Inscription' %}">S'inscrire</a>
        </div>
    </div>
    </nav>
    );
  }
}

export default Navbar;

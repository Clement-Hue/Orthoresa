import React, { Component } from 'react';
import ReactDOM from "react-dom";



class Navbar extends Component 
{

  render()
  {
    return (
            <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <a class="navbar-brand" href="{% url 'home' %}">Accueil</a>
    <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div class="navbar-nav">
        <a class="nav-item nav-link " href="{% url 'calendrier' %}">Rendez vous <span class="sr-only">(current)</span></a>
            <div class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                Panel 
            </a>
            <div class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                <a class="dropdown-item" href="{% url 'liste_patient' %}">Liste des patients</a>
                <a class="dropdown-item" href="{% url 'agenda' %}">Agenda</a>
            </div>
            </div>


        <a class="nav-item nav-link" href="{% url 'Deconnexion' %}">Déconnexion</a>


        <a class="nav-item nav-link " href="{% url 'Connexion' %}">Connexion</a>
        <a class="nav-item nav-link " href="{% url 'Inscription' %}">S'inscrire</a>
        </div>
    </div>
    </nav>
    );
  }
}

export default Navbar;

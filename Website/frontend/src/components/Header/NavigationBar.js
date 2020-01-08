import React, { Component,useState } from 'react';
import ReactDOM from "react-dom";
import {Navbar, Nav, NavDropdown,Button} from 'react-bootstrap';
import { Link,NavLink } from 'react-router-dom';
import routes from "../Routes";
import Connexion from "../Users/Connexion";

class NavigationBar extends Component 
{

  render()
  {
    return (
        <Navbar  bg="dark" expand="lg" >
          <Navbar.Brand as={Link} to={routes.home}>Accueil</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="mr-auto">
                <Nav.Link as={NavLink} to={routes.rendezVous}>Rendez vous</Nav.Link>
                  <NavDropdown title="panel" id="basic-nav-dropdown">
                      <NavDropdown.Item as={NavLink} to={routes.Ortho_panel.listePatient}>Liste des patients</NavDropdown.Item>
                      <NavDropdown.Item as={NavLink} to={routes.Ortho_panel.agenda}>Agenda</NavDropdown.Item>
                </NavDropdown>
                  <Nav.Link as={NavLink} to={routes.users.deconnexion}>Déconnexion</Nav.Link>
                  <Nav.Link as={NavLink} to={routes.users.inscription}>S'inscrire </Nav.Link>
                  <Connexion  />
              </Nav>
          </Navbar.Collapse>
        </Navbar>

    );
  }
}

export default NavigationBar;

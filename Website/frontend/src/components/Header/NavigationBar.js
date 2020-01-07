import React, { Component } from 'react';
import ReactDOM from "react-dom";
import {Navbar, Nav, NavDropdown} from 'react-bootstrap';
import routes from "../Routes";

class NavigationBar extends Component 
{

  render()
  {
    return (
        <Navbar  bg="dark" expand="lg" >
          <Navbar.Brand href={routes.home}>Accueil</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="mr-auto">
                <Nav.Link href={routes.rendezVous}>Rendez vous</Nav.Link>
                  <NavDropdown title="panel" id="basic-nav-dropdown">
                      <NavDropdown.Item href={routes.Ortho_panel.listePatient}>Liste des patients</NavDropdown.Item>
                      <NavDropdown.Item href={routes.Ortho_panel.agenda}>Agenda</NavDropdown.Item>
                </NavDropdown>
                  <Nav.Link href={routes.users.deconnexion}>Déconnexion</Nav.Link>
                  <Nav.Link href={routes.users.connexion}>Connexion </Nav.Link>
                  <Nav.Link href={routes.users.inscription}>S'inscrire </Nav.Link>
              </Nav>
          </Navbar.Collapse>
        </Navbar>

    );
  }
}

export default NavigationBar;

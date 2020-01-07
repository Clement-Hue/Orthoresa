import React, { Component } from 'react';
import ReactDOM from "react-dom";
import {Navbar, Nav, NavDropdown} from 'react-bootstrap';
import { Link,NavLink } from 'react-router-dom';
import routes from "../Routes";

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
                  <Nav.Link as={NavLink} to={routes.users.connexion}>Connexion </Nav.Link>
                  <Nav.Link as={NavLink} to={routes.users.inscription}>S'inscrire </Nav.Link>
              </Nav>
          </Navbar.Collapse>
        </Navbar>

    );
  }
}

export default NavigationBar;

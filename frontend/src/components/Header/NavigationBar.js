import React, { Component } from 'react';
import {Navbar, Nav, Button,Badge} from 'react-bootstrap';
import {connect} from 'react-redux'
import { Link,NavLink,withRouter } from 'react-router-dom';
import routes from "../Routes";
import ConnectModal from "../Users/ConnectModal";
import * as actions from "../store/actions/auth"
import "../../css/navbar.css"


class NavigationBar extends Component 
{
    constructor(){
        super()
    }


    /**
     * Déconnecte l'utilisateur lors du clique sur déconnexion et le renvoie
     * sur la page d'accueil
     */
    handleDeconnexion = () => {
        this.props.logout()
        this.props.history.push(routes.home)
    }

    /**
     * Demande au serveur si des patients sont non activé lors de la connexion 
     * @param {object} prevProps 
     */
    componentDidUpdate(prevProps){
        if (this.props.is_ortho != prevProps.is_ortho)
            this.props.alert_nonActive_patient()
    }

    /**
     * Demande au serveur si des patients sont non activé lors du rafraichissement de page
     */
    componentDidMount() {
        this.props.alert_nonActive_patient()
    }
    
    render()
    {
        const {new_patient} = this.props
        return (
            <Navbar  bg="dark" expand="lg" >
            <Navbar.Brand as={Link} to={routes.home}>Accueil</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="mr-auto">
                    {this.props.isAuthenticated ? 
                    <>
                    {!this.props.is_ortho ? 
                    <Nav.Link as={NavLink} to={routes.rendezVous}>Rendez vous</Nav.Link>
                    :
                    <>
                    <Nav.Link as={NavLink} to={routes.Ortho_panel.agenda}>Agenda</Nav.Link>

                    <Nav.Link as={NavLink} to={routes.Ortho_panel.listePatient}>Liste des patients
                     {new_patient ? <Badge pill variant="success"> Nouveau</Badge> :""}</Nav.Link>

                    <Nav.Link as={NavLink} to={routes.Ortho_panel.parametre}>Paramètres</Nav.Link>
                    </>
                    }
                    <Nav.Link as={NavLink} to={routes.compte}>Compte</Nav.Link>

                    <Button variant='link' onClick={this.handleDeconnexion}> Déconnexion</Button>
                    </>
                    :
                        <ConnectModal />
                    }
                </Nav>
            </Navbar.Collapse>
            </Navbar>

        );
    }
}

const mapStateToProps = state => {
    return {
      isAuthenticated: state.isAuthenticated,
      is_ortho: state.is_ortho,
      new_patient : state.new_patient
    }
}

const mapDispatchToProps = dispatch => {
    return {
      logout: () => dispatch(actions.logout()),
      alert_nonActive_patient: () => dispatch(actions.alert_nonActive_patient())
    }
}
  
// withRouter pour l'history
export default connect(mapStateToProps,mapDispatchToProps )(withRouter(NavigationBar))


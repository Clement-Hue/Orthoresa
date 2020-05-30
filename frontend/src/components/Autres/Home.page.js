import React, { Component } from 'react';
import { Container } from '@material-ui/core';
import banniere from '#image/banniere.jpg';


class HomePage extends Component {
    render() {
        return (
            <Container maxWidth="sm">
                <p>
                    Bienvenue sur Orthoresa !
                    Plateforme en ligne pour prendre rendez-vous avec votre orthophoniste.
                    Connectez-vous pour prendre rendez-vous !
                </p>
                <img className="image-responsive" src={banniere} alt="Orthoresa" />
            </Container>
        );
    }
}

export default HomePage;

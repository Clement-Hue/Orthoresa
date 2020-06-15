import React from 'react';
import { Container } from '@material-ui/core';
import banniere from '#image/banniere.jpg';


function HomePage() {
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

export default HomePage;

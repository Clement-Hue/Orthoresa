import React from 'react';
import { Container } from '@mui/material';
import { useSelector } from 'react-redux';
import { AppState } from 'store';
import { Navigate } from 'react-router-dom';
import routes from 'routes';

function HomePage() {
    const role = useSelector((state: AppState) => state.auth.role);

    if (role === 'Doctor') {
        return <Navigate to={routes.orthoPanel.agenda} replace />;
    }
    if (role === 'Patient') {
        return <Navigate to={routes.rendezVous} replace />;
    }
    return (
        <Container maxWidth="sm">
            <p>
                Bienvenue sur Orthoresa !
                Plateforme en ligne pour prendre rendez-vous avec votre orthophoniste.
                Connectez-vous pour prendre rendez-vous !
            </p>
        </Container>
    );
}

export default HomePage;

import PatientCard from 'components/doctor-panel/patient-list/patient-card/patient-card';
import React from 'react';
import { Box, Container, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import routes from 'routes';
import { ArrowBackIos } from '@mui/icons-material';

const PatientInformationPage:React.FC<{}> = () => (
    <Container>
        <Box display="flex" flexDirection="column">
            <Link
                sx={{ mb: 6, display: 'flex', alignItems: 'center' }}
                component={RouterLink}
                to={routes.orthoPanel.listePatient}
            >
                <ArrowBackIos />
                Liste des patients
            </Link>
            <PatientCard />
        </Box>
    </Container>
);

export default PatientInformationPage;

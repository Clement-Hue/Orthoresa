import PatientCard from 'components/doctor-panel/patient-list/patient-information/patient-card';
import React from 'react';
import { Box, Container, Link } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import routes from 'routes';
import { ArrowBackIos } from '@mui/icons-material';
import RendezVousCard from 'components/doctor-panel/patient-list/patient-information/rendez-vous-card';

const PatientInformationPage:React.FC<{}> = () => {
    const { patientId } = useParams();
    return (
        <Container maxWidth="md">
            <Box display="flex" gap={5} flexDirection="column">
                <Link
                    sx={{ display: 'flex', alignItems: 'center' }}
                    component={RouterLink}
                    to={routes.orthoPanel.listePatient}
                >
                    <ArrowBackIos />
                    Liste des patients
                </Link>
                <PatientCard patientId={Number(patientId)} />
                <Box display="flex" gap={5}>
                    <RendezVousCard patientId={Number(patientId)} />
                    <div style={{ width: '100%' }} />
                </Box>
            </Box>
        </Container>
    );
};

export default PatientInformationPage;

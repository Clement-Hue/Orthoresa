import PatientCard from 'components/doctor-panel/patient-list/patient-card/patient-card';
import React from 'react';
import { Grid } from '@mui/material';

const PatientInformationPage:React.FC<{}> = () => (
    <Grid container justifyContent="center">
        <Grid item>
            <PatientCard />
        </Grid>
    </Grid>
);

export default PatientInformationPage;

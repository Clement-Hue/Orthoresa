import React, { useState } from 'react';
import { Fab } from '@mui/material'; import {
    PersonAdd,
} from '@mui/icons-material';
import CreatePatientDialog from 'components/doctor-panel/patient-list/create-patient/create-patient-dialog';
import { makeStyles } from '@mui/styles';
import { Patient } from 'types';

const useStyles = makeStyles(() => ({
    iconAdd: {
        backgroundColor: '#77b300',
        '&:hover': {
            backgroundColor: '#99e600',
        },
    },
}));

const CreatePatientContainer = ({ onCreatedPatient } : Props) => {
    const [show, setShow] = useState(false);
    const classes = useStyles();
    return (
        <>
            <Fab className={classes.iconAdd} variant="extended" onClick={() => setShow(true)} aria-label="Ajouter un patient">
                <PersonAdd />
            </Fab>
            <CreatePatientDialog
                show={show}
                handleClose={() => setShow(false)}
                onCreatedPatient={onCreatedPatient}
            />
        </>
    );
};

interface Props {
    onCreatedPatient: (p: Patient) => void
}

export default CreatePatientContainer;

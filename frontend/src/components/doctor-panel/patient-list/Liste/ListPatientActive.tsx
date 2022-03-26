import React from 'react';
import {
    Slider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import { makeStyles, withStyles } from '@mui/styles';
import moment from 'moment';
import { Patient } from 'types';
import { Theme } from '@mui/material/styles';
import { EditField, ButtonDelete } from '#share';

const useStyles = makeStyles((theme: Theme) => ({
    rowTitle: {
        backgroundColor: theme.palette.primary.light,
    },
    tableRow: {
        '&:nth-of-type(odd)': {
            backgroundColor: '#f9e2d2',
        },
        '&:hover': {
            backgroundColor: '#f2c6a6',
        },
    },
    slider: {
        minWidth: 150,
        color: '#a95747',
    },
}));

const TitleCell = withStyles(() => ({
    root: {
        fontWeight: 'bold',
    },
}))(TableCell);

const valuetext = (value: number) => `${value}m`;

const ListPatientActive: React.FC<Props> = ({
    listPatient, handleDeletePatient, changePatientRdvDuration,
    changePatientPseudo,
}) => {
    const classes = useStyles();
    const marks = [{ value: 30, label: '30min' }, { value: 60, label: '1h' }, { value: 90, label: '1h30' },
        { value: 120, label: '2h' },
    ];
    return (
        <TableContainer>
            <Table size="small" aria-label="liste-Patient-active">
                <TableHead>
                    <TableRow className={classes.rowTitle}>
                        <TitleCell colSpan={2}>Liste des patients</TitleCell>
                        <TitleCell colSpan={2}>Durée des rendez-vous</TitleCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {listPatient.map((patient) => (
                        patient.isActive && (
                            <TableRow className={classes.tableRow} key={patient.id}>
                                <EditField
                                    tooltip={(
                                        <div>
                                            {patient.email}
                                            <br />
                                            {patient.phoneNumber}
                                        </div>
                                    )}
                                    fieldName={`${patient.id}`}
                                    initValue={patient.pseudo}
                                    handleSubmit={changePatientPseudo}
                                />
                                <TableCell>
                                    <Slider
                                        name="rdv_duration"
                                        defaultValue={
                                            moment.duration(patient.rdvDuration).asMinutes()
                                        }
                                        getAriaValueText={valuetext}
                                        aria-labelledby="slider-patient-rdvDuration"
                                        onChangeCommitted={
                                            (e: any, value) => !Array.isArray(value)
                                            && changePatientRdvDuration(patient.id, e, value)
                                        }
                                        step={15}
                                        marks={marks}
                                        min={15}
                                        max={120}
                                        valueLabelFormat={valuetext}
                                        valueLabelDisplay="auto"
                                        className={classes.slider}
                                    />
                                </TableCell>
                                <TableCell>
                                    <ButtonDelete
                                        onClick={
                                            () => handleDeletePatient(patient.id, false)
                                        }
                                    >
                                        Supprimer
                                    </ButtonDelete>
                                </TableCell>
                            </TableRow>
                        )
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

interface Props {
    listPatient: Patient[],
    changePatientRdvDuration: (
        patientId: number, e: React.ChangeEvent<{}>, value: number) => void,
    handleDeletePatient: (patientId: number, refused: boolean) => void,
    changePatientPseudo: (value: string, patientId: string) => void,
}

export default ListPatientActive;

import React from 'react';
import {
    Button, Table, TableBody, TableCell, TableContainer, CircularProgress, TableHead, TableRow,
} from '@mui/material';
import { makeStyles, withStyles } from '@mui/styles';
import { Patient } from 'types';

const useStyles = makeStyles(() => ({
    activeButton: {
        color: '#006600',
    },
    rowTitle: {
        backgroundColor: '#e99b63',
    },
    tableRow: {
        '&:nth-of-type(odd)': {
            backgroundColor: '#f9e2d2',
        },
        '&:hover': {
            backgroundColor: '#f2c6a6',
        },
    },
    tableNonActive: {
        marginTop: 10,
        marginBottom: 10,
    },
}));

const TitleCell = withStyles(() => ({
    root: {
        fontWeight: 'bold',
    },
}))(TableCell);

const ListPatientNonActive: React.FC<Props> = ({
    listPatient, activatedPatientId, loading, handleDeletePatient,
    activePatient,
}) => {
    const classes = useStyles();
    return (
        <TableContainer className={classes.tableNonActive}>
            <Table size="small" aria-label="liste-Patient-nonActive">
                <TableHead>
                    <TableRow className={classes.rowTitle}>
                        <TitleCell colSpan={3}>Liste des patients non activés</TitleCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {listPatient.map((patient) => (
                        !patient.isActive && (
                            <TableRow className={classes.tableRow} key={patient.id}>
                                <TableCell style={{ width: '60%' }}>
                                    {patient.pseudo}
                                </TableCell>
                                <TableCell style={{ textAlign: 'center' }}>
                                    {(activatedPatientId === patient.id && loading)
                                        ? <CircularProgress size={20} />
                                        : (
                                            <Button
                                                className={classes.activeButton}
                                                onClick={() => activePatient(patient.id)}
                                            >
                                                Accepter
                                            </Button>
                                        )}
                                </TableCell>
                                <TableCell>
                                    <Button
                                        color="secondary"
                                        onClick={
                                            () => handleDeletePatient(patient.id, true)
                                        }
                                    >
                                        Refuser
                                    </Button>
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
    activePatient: (patientId: number) => Promise<void>,
    handleDeletePatient: (patientId: number, refused: boolean) => void,
    activatedPatientId: number,
    loading?: boolean
}

export default ListPatientNonActive;

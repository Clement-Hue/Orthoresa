import React from 'react';
import PropTypes from 'prop-types';
import {
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    CircularProgress,
    TableHead,
    TableRow,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';

const styles = () => ({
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
});

const TitleCell = withStyles(() => ({
    root: {
        fontWeight: 'bold',
    },
}))(TableCell);


function ListPatientNonActive(props) {
    const {
        classes, listPatient, activatedPatientId, loading, handleDeletePatient,
        activePatient,
    } = props;
    return (
        <TableContainer className={classes.tableNonActive}>
            <Table size="small" aria-label="liste-patient-nonActive">
                <TableHead>
                    <TableRow className={classes.rowTitle}>
                        <TitleCell colSpan={3}>Liste des patients non activés</TitleCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {listPatient.map((patient) => (
                        !patient.is_active && (
                            <TableRow className={classes.tableRow} key={patient.id}>
                                <TableCell style={{ width: '60%' }}>
                                    {`${patient.prenom} ${patient.nom}`}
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
}

ListPatientNonActive.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    listPatient: PropTypes.arrayOf(PropTypes.object).isRequired,
    activePatient: PropTypes.func.isRequired,
    handleDeletePatient: PropTypes.func.isRequired,
    activatedPatientId: PropTypes.number.isRequired,
    loading: PropTypes.bool,
};

ListPatientNonActive.defaultProps = {
    loading: false,
};

export default withStyles(styles)(ListPatientNonActive);

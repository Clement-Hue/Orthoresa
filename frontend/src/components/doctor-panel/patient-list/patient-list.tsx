import React from 'react';
import {
    lighten,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import { makeStyles, styled } from '@mui/styles';
import { Patient } from 'types';
import { Theme } from '@mui/material/styles';

const useStyles = makeStyles((theme: Theme) => ({
    tableRow: {
        '&:nth-of-type(odd)': {
            backgroundColor: lighten(theme.palette.primary.light, 0.7),
        },
        '&:hover': {
            backgroundColor: lighten(theme.palette.primary.main, 0.5),
        },
    },
}));

const TitleCell = styled(TableCell)({
    fontWeight: 'bold',
});

const PatientList: React.FC<Props> = ({
    patientLIst, renderActions, ...props
}) => {
    const classes = useStyles();
    return (
        <TableContainer>
            <Table size="small" {...props}>
                <TableHead>
                    <TableRow sx={{ backgroundColor: 'primary.light' }}>
                        <TitleCell colSpan={1}>Nom complet</TitleCell>
                        <TitleCell colSpan={1}>Adresse email</TitleCell>
                        <TitleCell colSpan={1}>Numéro de téléphone</TitleCell>
                        <TitleCell colSpan={1}>Actions</TitleCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {patientLIst?.map((patient) => (
                        <TableRow className={classes.tableRow} key={patient.id}>
                            <TableCell>
                                {patient.pseudo}
                            </TableCell>
                            <TableCell>
                                {patient.email}
                            </TableCell>
                            <TableCell>
                                {patient.phoneNumber}
                            </TableCell>
                            <TableCell>
                                {renderActions(patient)}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

interface Props {
    patientLIst: Patient[],
    renderActions: (patient: Patient) => React.ReactNode
}

export default PatientList;

import React, { useState } from 'react';
import {
    lighten, Pagination,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import { makeStyles, styled } from '@mui/styles';
import { Patient } from 'types';
import { Theme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

const useStyles = makeStyles((theme: Theme) => ({
    tableRow: {
        cursor: 'pointer',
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

const ROW_PER_PAGE = 10;

const PatientList: React.FC<Props> = ({
    patientLIst, renderActions, ...props
}) => {
    const [page, setPage] = useState(1);
    const navigate = useNavigate();
    const classes = useStyles();
    return (
        <div style={{
            gap: 10, display: 'flex', alignItems: 'center', flexDirection: 'column',
        }}
        >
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
                        {patientLIst?.slice((page - 1) * ROW_PER_PAGE, (page - 1)
                            * ROW_PER_PAGE + ROW_PER_PAGE)
                            .map((patient) => (
                                <TableRow
                                    className={classes.tableRow}
                                    key={patient.id}
                                    onClick={() => navigate(String(patient.id))}
                                >
                                    <TableCell>
                                        {patient.pseudo}
                                    </TableCell>
                                    <TableCell>
                                        {patient.email}
                                    </TableCell>
                                    <TableCell>
                                        {patient.phoneNumber}
                                    </TableCell>
                                    <TableCell onClick={(e) => e.stopPropagation()}>
                                        {renderActions(patient)}
                                    </TableCell>
                                </TableRow>
                            ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Pagination
                onChange={(e, p) => setPage(p)}
                page={page}
                count={Math.ceil(patientLIst.length / ROW_PER_PAGE)}
                color="primary"
                size="large"
            />
        </div>
    );
};

interface Props {
    patientLIst: Patient[],
    renderActions: (patient: Patient) => React.ReactNode
}

export default PatientList;

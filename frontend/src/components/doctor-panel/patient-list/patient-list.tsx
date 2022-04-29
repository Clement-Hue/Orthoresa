import React, { useState } from 'react';
import {
    Box, Pagination,
    Table, TableBody, TableCell, TableContainer, TableHead,
} from '@mui/material';
import { Patient } from 'types';
import { useNavigate } from 'react-router-dom';
import { TableHeaderRow, TableRow, TitleCell } from '#share';

const ROW_PER_PAGE = 10;

function sortList(patientLIst: Patient[]) {
    return patientLIst.sort((p1, p2) => (
        p1.lastname.localeCompare(p2.lastname) || p1.firstname.localeCompare(p2.firstname)
    ));
}

const PatientList: React.FC<Props> = ({
    patientList = [], renderActions,
}) => {
    const [page, setPage] = useState(1);
    const navigate = useNavigate();
    return (
        <Box sx={{
            gap: 2, display: 'flex', alignItems: 'center', flexDirection: 'column',
        }}
        >
            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableHeaderRow>
                            <TitleCell colSpan={1}>Nom complet</TitleCell>
                            <TitleCell colSpan={1}>Adresse email</TitleCell>
                            <TitleCell colSpan={1}>Numéro de téléphone</TitleCell>
                            <TitleCell colSpan={1}>Actions</TitleCell>
                        </TableHeaderRow>
                    </TableHead>
                    <TableBody>
                        {sortList(patientList).slice((page - 1) * ROW_PER_PAGE, (page - 1)
                            * ROW_PER_PAGE + ROW_PER_PAGE)
                            .map((patient) => (
                                <TableRow
                                    sx={{ cursor: 'pointer' }}
                                    key={patient.id}
                                    onClick={() => navigate(String(patient.id))}
                                >
                                    <TableCell>
                                        {patient.firstname}
                                        {' '}
                                        {patient.lastname}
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
                count={Math.ceil(patientList.length / ROW_PER_PAGE)}
                color="primary"
                size="large"
            />
        </Box>
    );
};

interface Props {
    patientList?: Patient[],
    renderActions: (patient: Patient) => React.ReactNode
}

export default PatientList;

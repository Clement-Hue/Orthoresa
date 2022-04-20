import React from 'react';
import {
    Paper, Table, TableBody, TableCell, TableContainer, TableHead,
} from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { TableHeaderRow, TitleCell, TableRow } from '#share';

const RendezVousList: React.FC<{}> = () => (
    <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="Liste des futures rendez-vous">
            <TableHead>
                <TableHeaderRow>
                    <TitleCell align="center">Date</TitleCell>
                    <TitleCell align="center">Durée</TitleCell>
                    <TitleCell align="center">Pris par</TitleCell>
                    <TitleCell align="center">Confirmé</TitleCell>
                </TableHeaderRow>
            </TableHead>
            <TableBody>
                <TableRow sx={{ cursor: 'pointer' }}>
                    <TableCell align="center">2022-01-01 à 10:00</TableCell>
                    <TableCell align="center">30m</TableCell>
                    <TableCell align="center">Vous</TableCell>
                    <TableCell align="center"><CheckCircle color="success" /></TableCell>
                </TableRow>
            </TableBody>
        </Table>
    </TableContainer>
);

export default RendezVousList;

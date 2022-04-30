import React, { useState } from 'react';
import {
    Box,
    Pagination,
    Paper, Table, TableBody, TableCell, TableContainer, TableHead,
} from '@mui/material';
import { Cancel, CheckCircle } from '@mui/icons-material';
import { RendezVous } from 'types';
import moment from 'moment';
import EditRendezVousDialog from 'components/doctor-panel/agenda/dialogs/edit-rendez-vous-dialog';
import { TableHeaderRow, TitleCell, TableRow } from '#share';

const ROW_PER_PAGE = 8;
const RendezVousList: React.FC<Props> = ({
    rdvList = [],
    onRdvDeleted, onRdvUpdated,
}) => {
    const [editedRdv, setEditedRdv] = useState<RendezVous | null >(null);
    const [page, setPage] = useState(1);
    return (
        <>
            {editedRdv && (
                <EditRendezVousDialog
                    open
                    onClose={() => setEditedRdv(null)}
                    rdv={editedRdv}
                    onRdvDeleted={onRdvDeleted}
                    onRdvUpdated={onRdvUpdated}
                />
            )}
            <Box sx={{
                display: 'flex', gap: 2, flexDirection: 'column', alignItems: 'center',
            }}
            >
                <TableContainer component={Paper}>
                    <Table size="small">
                        <TableHead>
                            <TableHeaderRow>
                                <TitleCell align="center">Date</TitleCell>
                                <TitleCell align="center">Durée</TitleCell>
                                <TitleCell align="center">Pris par</TitleCell>
                                <TitleCell align="center">Confirmé</TitleCell>
                            </TableHeaderRow>
                        </TableHead>
                        <TableBody>
                            {!rdvList?.length ? (
                                <TableRow>
                                    <TableCell sx={{ textAlign: 'center' }} colSpan={4} size="medium"> Aucun rendez-vous </TableCell>
                                </TableRow>
                            ) : rdvList.sort((r1, r2) => (
                                moment(r1.start) > moment(r2.start) ? -1 : 1
                            )).slice((page - 1) * ROW_PER_PAGE, (page - 1)
                                * ROW_PER_PAGE + ROW_PER_PAGE)
                                .map((rdv) => (
                                    <TableRow onClick={() => setEditedRdv(rdv)} key={rdv.id} sx={{ cursor: 'pointer' }}>
                                        <TableCell align="center">
                                            {moment(rdv.start).format('YYYY-MM-DD à HH:mm')}
                                        </TableCell>
                                        <TableCell align="center">
                                            {moment(rdv.end).diff(moment(rdv.start), 'minutes')}
                                            m
                                        </TableCell>
                                        <TableCell
                                            align="center"
                                        >
                                            {rdv.takeBy === 'Doctor' ? 'Vous' : 'Patient'}
                                        </TableCell>
                                        <TableCell align="center">
                                            {rdv.confirm ? (
                                                <CheckCircle
                                                    aria-label="Confirmé"
                                                    color="success"
                                                />
                                            ) : (
                                                <Cancel aria-label="non confirmé" color="error" />
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <Pagination
                    onChange={(e, p) => setPage(p)}
                    page={page}
                    count={Math.ceil(rdvList.length / ROW_PER_PAGE)}
                    color="primary"
                    size="small"
                />
            </Box>
        </>
    );
};

interface Props {
    rdvList?: RendezVous[]
    onRdvDeleted?: (id: number) => void
    onRdvUpdated?: (updatedRdv: RendezVous, renewedRdv: RendezVous[]) => void
}

export default RendezVousList;

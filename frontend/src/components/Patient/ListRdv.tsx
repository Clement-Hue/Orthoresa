import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    Table, TableBody, TableContainer, TableHead, TableRow, TableCell, Typography,
} from '@material-ui/core';
import moment from 'moment';
import { ButtonDelete } from '#components/share/Buttons';
import { RdvPatient } from '#components/Interfaces';

const styles = () => ({
    tableRow: {
        '&:hover': {
            backgroundColor: '#f9e2d2',
        },
    },
    textConfirmed: {
        color: 'green',
    },
    textNotConfirmed: {
        color: '#e6b800',
    },
});


const ListRdv: React.FC<Props> = ({
    classes, listRdv, handleDeleteRdv,
}) => (
    <>
        <Typography style={{ marginBottom: 10 }} variant="h5">
            Mes rendez-vous
        </Typography>
        <TableContainer>
            <Table size="small" aria-label="table">
                <TableHead>
                    <TableRow>
                        <TableCell>Rendez-vous</TableCell>
                        <TableCell>Statut</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {listRdv?.map((rdv) => (
                        <TableRow className={classes.tableRow} key={rdv.id}>
                            <TableCell>
                                {moment(rdv.debut).format('dddd DD MMMM à HH:mm')}
                            </TableCell>
                            <TableCell>
                                {rdv.confirme
                                    ? (
                                        <Typography className={classes.textConfirmed}>
                                            Confirmé
                                        </Typography>
                                    )
                                    : (
                                        <Typography className={classes.textNotConfirmed}>
                                            Non confirmé
                                        </Typography>
                                    ) }
                            </TableCell>
                            <TableCell>
                                <ButtonDelete
                                    onClick={() => handleDeleteRdv(rdv.id, rdv.confirme)}
                                >
                                    Annuler
                                </ButtonDelete>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </>
);

interface Props {
    handleDeleteRdv: (rdvId: number, confirme: boolean) => void
    classes: { [key:string]: string },
    listRdv?: RdvPatient[],
}

export default withStyles(styles)(ListRdv);

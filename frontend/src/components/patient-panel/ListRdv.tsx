import React from 'react';
import { withStyles } from '@mui/styles';
import {
    Table, TableBody, TableContainer, TableHead, TableRow, TableCell, Typography, lighten,
} from '@mui/material';
import moment from 'moment';
import { Reservation } from 'types';
import { Theme } from '@mui/material/styles';
import { FormButton } from '#share';

const styles = (theme: Theme) => ({
    tableRow: {
        '&:hover': {
            backgroundColor: lighten(theme.palette.primary.light, 0.7),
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
                                {moment(rdv.start).format('dddd DD MMMM à HH:mm')}
                            </TableCell>
                            <TableCell>
                                {rdv.confirm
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
                                <FormButton
                                    color="error"
                                    onClick={() => handleDeleteRdv(rdv.id, rdv.confirm)}
                                >
                                    Annuler
                                </FormButton>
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
    listRdv?: Reservation[],
}

export default withStyles(styles)(ListRdv);

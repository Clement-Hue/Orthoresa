import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    Table,
    TableBody,
    TableContainer,
    TableHead,
    TableRow,
    TableCell,
    Typography,
} from '@material-ui/core';
import moment from 'moment';
import { ButtonDelete } from '#components/share/Buttons';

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


function ListRdv(props) {
    const {
        classes, listRdv, handleDeleteRdv,
    } = props;
    return (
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
                        {listRdv.map((rdv) => (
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
}

ListRdv.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    listRdv: PropTypes.arrayOf(PropTypes.object),
    handleDeleteRdv: PropTypes.func.isRequired,
};

ListRdv.defaultProps = {
    listRdv: [],
};

export default withStyles(styles)(ListRdv);

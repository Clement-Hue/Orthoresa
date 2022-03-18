import React from 'react';
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import { EditField } from '#share';
import { RegistrationData } from '#types';

const styles = () => ({
    tableHead: {
        backgroundColor: '#858585',
    },
    tableRow: {
        '&:nth-of-type(odd)': {
            backgroundColor: '#ededed',
        },
        '&:hover': {
            backgroundColor: '#e5e5e5',
        },
    },
});

const InfoUserTable: React.FC<Props> = ({
    classes, handleSubmit, user,
}) => (
    <TableContainer>
        <Table size="small" className={classes.table}>
            <TableHead>
                <TableRow className={classes.tableHead}>
                    <TableCell colSpan={2}> Informations personnelles</TableCell>
                    <TableCell colSpan={1}> Modifier</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                <TableRow className={classes.tableRow}>
                    <EditField
                        initValue={user?.lastname}
                        name="Nom"
                        fieldName="lastname"
                        handleSubmit={handleSubmit}
                    />
                </TableRow>
                <TableRow className={classes.tableRow}>
                    <EditField
                        initValue={user?.firstname}
                        name="Prénom"
                        fieldName="firstname"
                        handleSubmit={handleSubmit}
                    />
                </TableRow>
                <TableRow className={classes.tableRow}>
                    <EditField
                        initValue={user?.email}
                        name="Adresse email"
                        fieldName="email"
                        handleSubmit={handleSubmit}
                    />
                </TableRow>
                <TableRow className={classes.tableRow}>
                    <EditField
                        initValue={user?.phoneNumber}
                        name="Numéro de téléphone"
                        fieldName="phoneNumber"
                        handleSubmit={handleSubmit}
                    />
                </TableRow>
            </TableBody>
        </Table>
    </TableContainer>
);

interface Props {
    handleSubmit: (value: string, fieldName: string) => void,
    classes: { [key:string]: string},
    user?: RegistrationData,
}

export default withStyles(styles)(InfoUserTable);

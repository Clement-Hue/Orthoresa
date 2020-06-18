import React, { useState } from 'react';
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    List, ListItem, ListItemIcon, ListItemText, Divider,
} from '@material-ui/core';
import { HighlightOff } from '@material-ui/icons';
import { withStyles } from '@material-ui/core/styles';
import { EditField, ConfirmDialog, Feedback } from '#share';
import { UserData, ErrorUser } from '#types';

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


const InfoPerso: React.FC<Props> = ({
    classes, handleSubmit, handleDeleteCompte, user, errors, successMessage,
    handleCloseAlert,
}) => {
    const [confirmDelete, setConfirmDelete] = useState(false);
    return (
        <>
            <Feedback
                errors={errors}
                show={successMessage}
                handleClose={handleCloseAlert}
            />
            <ConfirmDialog
                show={confirmDelete}
                title="Êtes-vous sûr de vouloir supprimer votre compte ?"
                buttonText="Supprimer mon compte"
                handleConfirm={handleDeleteCompte}
                handleClose={() => setConfirmDelete(false)}
            >
            Toutes vos informations personnelles seront définitivement supprimées.
            Vous serez aussitôt déconnecté.
            </ConfirmDialog>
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
                                defaultValue={user?.nom}
                                name="Nom"
                                fieldName="nom"
                                handleSubmit={handleSubmit}
                            />
                        </TableRow>
                        <TableRow className={classes.tableRow}>
                            <EditField
                                defaultValue={user?.prenom}
                                name="Prénom"
                                fieldName="prenom"
                                handleSubmit={handleSubmit}
                            />
                        </TableRow>
                        <TableRow className={classes.tableRow}>
                            <EditField
                                defaultValue={user?.email}
                                name="Adresse email"
                                fieldName="email"
                                handleSubmit={handleSubmit}
                            />
                        </TableRow>
                        <TableRow className={classes.tableRow}>
                            <EditField
                                defaultValue={user?.numeroTel}
                                name="Numéro de téléphone"
                                fieldName="numeroTel"
                                handleSubmit={handleSubmit}
                            />
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
            <Divider />
            <List component="nav" aria-label="main mailbox folders">
                <ListItem button onClick={() => setConfirmDelete(true)}>
                    <ListItemIcon>
                        <HighlightOff fontSize="large" color="secondary" />
                    </ListItemIcon>
                    <ListItemText primary="Supprimer mon compte" />
                </ListItem>
            </List>
        </>
    );
};

interface Props {
    handleSubmit: (value: string, fieldName: string) => void,
    handleDeleteCompte: () => void,
    handleCloseAlert: (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => void,
    classes: { [key:string]: string},
    successMessage: boolean,
    errors?: ErrorUser,
    user?: UserData,
}

export default withStyles(styles)(InfoPerso);

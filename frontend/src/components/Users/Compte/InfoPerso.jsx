import React from 'react';
import PropTypes from 'prop-types';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import Field from './Field';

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


function InfoPerso(props) {
    const {
        classes, user, fields, handleEdit, handleCancelEdit, handleInputChange,
        handleSubmit,
    } = props;
    return (
        <TableContainer>
            <Table size="small" className={classes.table}>
                <TableHead>
                    <TableRow className={classes.tableHead}>
                        <TableCell colSpan="2"> Informations personnelles</TableCell>
                        <TableCell colSpan="1"> Modifier</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    <TableRow className={classes.tableRow}>
                        <Field
                            defaultValue={user.nom}
                            name="Nom"
                            fieldName="nom"
                            edit={fields.nom}
                            handleEdit={handleEdit}
                            handleCancelEdit={handleCancelEdit}
                            handleSubmit={handleSubmit}
                            handleInputChange={handleInputChange}
                        />
                    </TableRow>
                    <TableRow className={classes.tableRow}>
                        <Field
                            defaultValue={user.prenom}
                            name="Prénom"
                            fieldName="prenom"
                            edit={fields.prenom}
                            handleEdit={handleEdit}
                            handleCancelEdit={handleCancelEdit}
                            handleSubmit={handleSubmit}
                            handleInputChange={handleInputChange}
                        />
                    </TableRow>
                    <TableRow className={classes.tableRow}>
                        <Field
                            defaultValue={user.email}
                            name="Adresse email"
                            fieldName="email"
                            edit={fields.email}
                            handleEdit={handleEdit}
                            handleCancelEdit={handleCancelEdit}
                            handleSubmit={handleSubmit}
                            handleInputChange={handleInputChange}
                        />
                    </TableRow>
                    <TableRow className={classes.tableRow}>
                        <Field
                            defaultValue={user.numero_tel}
                            name="Numéro de téléphone"
                            fieldName="numeroTel"
                            edit={fields.numeroTel}
                            handleEdit={handleEdit}
                            handleCancelEdit={handleCancelEdit}
                            handleSubmit={handleSubmit}
                            handleInputChange={handleInputChange}
                        />
                    </TableRow>
                </TableBody>
            </Table>
        </TableContainer>
    );
}

InfoPerso.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    handleInputChange: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func.isRequired,
    handleCancelEdit: PropTypes.func.isRequired,
    handleEdit: PropTypes.func.isRequired,
    user: PropTypes.objectOf(PropTypes.string).isRequired,
    fields: PropTypes.objectOf(PropTypes.bool).isRequired,
};

export default withStyles(styles)(InfoPerso);

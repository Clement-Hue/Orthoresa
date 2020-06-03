import React from 'react';
import PropTypes from 'prop-types';
import {
    Slider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import moment from 'moment';
import Field from '#components/Users/Compte/Tabs/Field';
import { ButtonDelete } from '#components/share/Buttons';

const styles = () => ({
    rowTitle: {
        backgroundColor: '#e99b63',
    },
    tableRow: {
        '&:nth-of-type(odd)': {
            backgroundColor: '#f9e2d2',
        },
        '&:hover': {
            backgroundColor: '#f2c6a6',
        },
    },
    slider: {
        minWidth: 150,
        color: '#a95747',
    },
});

const TitleCell = withStyles(() => ({
    root: {
        fontWeight: 'bold',
    },
}))(TableCell);


const valuetext = (value) => `${value}m`;

function ListPatientActive(props) {
    const {
        classes, listPatient, handleDeletePatient, changePatientRdvDuration,
        changePatientPseudo,
    } = props;
    const marks = [{ value: 30, label: '30min' }, { value: 60, label: '1h' }, { value: 90, label: '1h30' },
        { value: 120, label: '2h' },
    ];
    return (
        <TableContainer>
            <Table size="small" aria-label="liste-patient-active">
                <TableHead>
                    <TableRow className={classes.rowTitle}>
                        <TitleCell colSpan={2}>Liste des patients</TitleCell>
                        <TitleCell colSpan={2}>Durée des rendez-vous</TitleCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {listPatient.map((patient) => (
                        patient.is_active ? (
                            <TableRow className={classes.tableRow} key={patient.id}>
                                <Field
                                    fieldName={`${patient.id}`}
                                    defaultValue={patient.pseudo}
                                    handleSubmit={changePatientPseudo}
                                />
                                <TableCell>
                                    <Slider
                                        name="rdv_duration"
                                        defaultValue={
                                            moment.duration(patient.rdv_duration).asMinutes()
                                        }
                                        getAriaValueText={valuetext}
                                        aria-labelledby="slider-patient-rdvDuration"
                                        onChangeCommitted={
                                            (e, value) => changePatientRdvDuration(
                                                patient.id, e, value,
                                            )
                                        }
                                        step={15}
                                        marks={marks}
                                        min={15}
                                        max={120}
                                        valueLabelFormat={valuetext}
                                        valueLabelDisplay="auto"
                                        className={classes.slider}
                                    />
                                </TableCell>
                                <TableCell>
                                    <ButtonDelete
                                        onClick={
                                            () => handleDeletePatient(patient.id, false)
                                        }
                                    >
                                        Supprimer
                                    </ButtonDelete>
                                </TableCell>
                            </TableRow>
                        ) : undefined
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

ListPatientActive.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    listPatient: PropTypes.arrayOf(PropTypes.object).isRequired,
    changePatientRdvDuration: PropTypes.func.isRequired,
    handleDeletePatient: PropTypes.func.isRequired,
    changePatientPseudo: PropTypes.func.isRequired,
};

export default withStyles(styles)(ListPatientActive);

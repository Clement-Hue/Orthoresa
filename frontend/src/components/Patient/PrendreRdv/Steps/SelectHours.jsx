import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    Chip,
    Typography,
} from '@material-ui/core';
import moment from 'moment';

const ChipHeure = withStyles((theme) => ({
    root: {
        margin: theme.spacing(0.5),
        backgroundColor: '#efb78f',
        '&:hover': {
            backgroundColor: '#c9641d',
        },
    },
}))(Chip);

function SelectHours(props) {
    const {
        classes, listHoraire, nextStep,
    } = props;
    return (
        <div className={classes.centerChip}>
            <Typography>
                Horaire disponible
            </Typography>
            {listHoraire.map((horaire) => (
                <ChipHeure
                    key={horaire}
                    onClick={() => nextStep(horaire)}
                    label={moment(horaire, 'HH:mm:ss').format('HH:mm')}
                />
            ))}
        </div>
    );
}

SelectHours.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    listHoraire: PropTypes.arrayOf(PropTypes.string),
    nextStep: PropTypes.func.isRequired,
};

SelectHours.defaultProps = {
    listHoraire: [],
};

export default SelectHours;

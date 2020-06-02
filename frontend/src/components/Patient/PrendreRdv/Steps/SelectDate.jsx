import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    IconButton,
    Typography,
    Chip,
} from '@material-ui/core';
import { ArrowBackIos, ArrowForwardIos } from '@material-ui/icons';
import moment from 'moment';


const ChipDate = withStyles((theme) => ({
    root: {
        margin: theme.spacing(0.5),
        padding: theme.spacing(2),
        borderRadius: 0,
        backgroundColor: '#efb78f',
        '&:hover': {
            backgroundColor: '#c9641d',
        },
    },
}))(Chip);


function SelectDate(props) {
    const {
        classes, listDate, nextStep,
    } = props;
    const [rangeInf, setRangeInf] = useState(0);
    const [rangeSup, setRangeSup] = useState(5);
    const showSuivant = () => {
        setRangeInf(rangeInf + 5);
        setRangeSup(rangeSup + 5);
    };
    const showPrecedent = () => {
        setRangeInf(rangeInf - 5);
        setRangeSup(rangeSup - 5);
    };
    return (
        <div className={classes.centerChip}>
            <Typography>
                Liste des jours
            </Typography>
            <IconButton hidden={rangeInf === 0} onClick={showPrecedent}>
                <ArrowBackIos />
            </IconButton>
            {listDate.slice(rangeInf, rangeSup).map((date) => (
                <ChipDate
                    key={date}
                    onClick={() => nextStep(date.toDate())}
                    label={moment(date).format('dddd Do MMMM')}
                />
            ))}
            <IconButton hidden={rangeSup >= listDate.length} onClick={showSuivant}>
                <ArrowForwardIos />
            </IconButton>
        </div>
    );
}

SelectDate.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    listDate: PropTypes.arrayOf(PropTypes.object),
    nextStep: PropTypes.func.isRequired,
};

SelectDate.defaultProps = {
    listDate: [],
};

export default SelectDate;

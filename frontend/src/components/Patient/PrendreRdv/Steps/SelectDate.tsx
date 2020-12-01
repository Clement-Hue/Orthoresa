import React, { useState } from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    IconButton, Typography, Chip,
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


const SelectDate: React.FC<Props> = ({
    classes, listDate = [], nextStep,
}) => {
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
                    key={moment(date).format('dddd Do MMMM')}
                    onClick={() => nextStep(date.toDate())}
                    label={moment(date).format('dddd Do MMMM')}
                />
            ))}
            <IconButton hidden={rangeSup >= listDate.length} onClick={showSuivant}>
                <ArrowForwardIos />
            </IconButton>
        </div>
    );
};

interface Props {
    nextStep: (date: Date) => void,
    classes: {[key:string]: string },
    listDate?: moment.Moment[],
}

export default SelectDate;

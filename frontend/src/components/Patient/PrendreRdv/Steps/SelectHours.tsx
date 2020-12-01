import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    Chip, Typography,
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

const SelectHours: React.FC<Props> = ({
    classes, listHoraire, nextStep,
}) => (
    <div className={classes.centerChip}>
        <Typography>
            {listHoraire.length ? 'Horaire disponible' : 'Plus de créneaux disponible, veuillez selectionner un autre jour'}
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

interface Props {
    nextStep: (horaire: string) => void,
    classes: { [key:string]: string },
    listHoraire: string[],
}


export default SelectHours;

import React from 'react';
import { TextField } from '#share';

const PeriodField: React.FC<Props> = ({ nameEnd, nameStart }) => (
    <>
        <TextField
            required
            sx={{ width: '50%' }}
            margin="normal"
            name={nameStart}
            type="datetime-local"
            label="Date et heure de début"
        />
        <TextField
            required
            sx={{ width: '50%' }}
            margin="normal"
            name={nameEnd}
            type="datetime-local"
            label="Date et heure de fin"
        />
    </>
);

interface Props {
    nameStart: string
    nameEnd: string
}

export default PeriodField;

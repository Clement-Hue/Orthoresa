import React from 'react';
import { TextField } from '#share';

const PeriodField: React.FC<Props> = ({ startProps, endProps }) => (
    <>
        <TextField
            required
            sx={{ width: '50%' }}
            margin="normal"
            name="start"
            type="datetime-local"
            label="Date et heure de début"
            {...startProps}
        />
        <TextField
            required
            name="end"
            sx={{ width: '50%' }}
            margin="normal"
            type="datetime-local"
            label="Date et heure de fin"
            {...endProps}
        />
    </>
);

interface FieldProps {
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
    name?: string
}

interface Props {
    startProps?: FieldProps
    endProps?: FieldProps
}

export default PeriodField;

import React from 'react';
import {
    FormControl,
    InputLabel,
    Select,
} from '@material-ui/core';


const SelectField: React.FC<Props> = ({
    error = false, onChange, value = '', children, label, name, classes,
}) => (
    <FormControl classes={classes} fullWidth error={!!error}>
        <InputLabel id="choix-input">
            {label}
        </InputLabel>
        <Select
            labelId="choix-input"
            id="select-input"
            data-testid="my-wrapper"
            value={value}
            name={name}
            onChange={onChange}
        >
            {children}
        </Select>
    </FormControl>
);

interface Props {
    classes?: { [key:string] : string},
    value?: string | number
    error?: string | boolean,
    onChange: (event: any) => void,
    name: string,
    label: string
}


export default SelectField;

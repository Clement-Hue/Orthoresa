import React from 'react';
import PropTypes from 'prop-types';
import {
    FormControl,
    InputLabel,
    Select,
} from '@material-ui/core';


function SelectField(props) {
    const {
        error, onChange, value, children, label, name, className,
    } = props;
    return (
        <FormControl className={className} fullWidth error={!!error}>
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
}


SelectField.propTypes = {
    children: PropTypes.oneOfType([
        PropTypes.arrayOf(PropTypes.node),
        PropTypes.node,
    ]).isRequired,
    className: PropTypes.string,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    error: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
    onChange: PropTypes.func.isRequired,
    name: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
};

SelectField.defaultProps = {
    className: '',
    value: '',
    error: false,
};


export default SelectField;

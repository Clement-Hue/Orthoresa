import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import {
    Input,
    TableCell,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import {
    Cancel, CheckCircle, Edit,
} from '@material-ui/icons';

const styles = (theme) => ({
    button: {
        cursor: 'pointer',
    },
    checkButton: {
        cursor: 'pointer',
        color: 'green',
        marginRight: theme.spacing(1),
        fontSize: 30,
    },
    cancelButton: {
        cursor: 'pointer',
        color: 'red',
        fontSize: 30,
    },
});

const InputCell = withStyles(() => ({
    root: {
        minWidth: '50%',
    },
}))(TableCell);

function EditField(props) {
    const {
        classes, fieldName, handleSubmit, name, defaultValue,
    } = props;
    const [edit, setEdit] = useState(false);
    const [value, setValue] = useState(defaultValue);

    useEffect(() => {
        setValue(defaultValue);
    }, [defaultValue, edit]);

    const onClick = () => {
        handleSubmit(value, Number(fieldName));
        setEdit(false);
    };

    const onKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSubmit(value, Number(fieldName));
            setEdit(false);
        }
    };

    const openEdit = useCallback(() => setEdit(true), [setEdit]);
    const cancelEdit = useCallback(() => setEdit(false), [setEdit]);

    return (
        <>
            <TableCell hidden={!name}>{name}</TableCell>
            <InputCell onKeyPress={onKeyPress}>
                {edit
                    ? (
                        <>
                            <Input
                                autoFocus
                                name={fieldName}
                                type="text"
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                            />
                            <CheckCircle
                                className={classes.checkButton}
                                onClick={onClick}
                            />
                            <Cancel
                                className={classes.cancelButton}
                                onClick={cancelEdit}
                            />
                        </>
                    )
                    : defaultValue}
            </InputCell>
            <TableCell>
                <Edit
                    className={classes.button}
                    onClick={openEdit}
                />
            </TableCell>
        </>
    );
}

EditField.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    defaultValue: PropTypes.string,
    handleSubmit: PropTypes.func.isRequired,
    name: PropTypes.string,
    fieldName: PropTypes.string.isRequired,
};

EditField.defaultProps = {
    name: '',
    defaultValue: '',
};

export default withStyles(styles)(EditField);

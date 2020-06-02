import React from 'react';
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

function handleKeyPress(event, handleSubmit, fieldName) {
    if (event.key === 'Enter') {
        event.preventDefault();
        handleSubmit(fieldName);
    }
}


function Field(props) {
    const {
        classes, handleInputChange, defaultValue, fieldName,
        handleSubmit, handleCancelEdit, edit, handleEdit, name,
    } = props;
    return (
        <>
            <TableCell>{name}</TableCell>
            <InputCell onKeyPress={(e) => handleKeyPress(e, handleSubmit, fieldName)}>
                {edit
                    ? (
                        <>
                            <Input
                                autoFocus
                                name={fieldName}
                                type="text"
                                defaultValue={defaultValue}
                                onChange={handleInputChange}
                            />
                            <CheckCircle
                                className={classes.checkButton}
                                onClick={() => handleSubmit(fieldName)}
                            />
                            <Cancel
                                className={classes.cancelButton}
                                onClick={() => handleCancelEdit(fieldName)}
                            />
                        </>
                    )
                    : defaultValue}
            </InputCell>
            <TableCell>
                <Edit
                    className={classes.button}
                    onClick={() => handleEdit(fieldName)}
                />
            </TableCell>
        </>
    );
}

Field.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    defaultValue: PropTypes.string,
    handleEdit: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func.isRequired,
    handleCancelEdit: PropTypes.func.isRequired,
    handleInputChange: PropTypes.func.isRequired,
    name: PropTypes.string.isRequired,
    fieldName: PropTypes.string.isRequired,
    edit: PropTypes.bool,
};

Field.defaultProps = {
    edit: false,
    defaultValue: '',
};

export default withStyles(styles)(Field);

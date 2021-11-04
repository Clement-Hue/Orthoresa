import React, { useState, useEffect, useCallback } from 'react';
import {
    IconButton,
    Input, TableCell,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import {
    Cancel, CheckCircle, Edit,
} from '@material-ui/icons';
import { Tooltip } from '#share';

const styles = () => ({
    checkButton: {
        color: 'green',
    },
    cancelButton: {
        color: 'red',
    },
});

const InputCell = withStyles(() => ({
    root: {
        minWidth: '50%',
    },
}))(TableCell);

const EditField: React.FC<Props> = ({
    classes, fieldName, handleSubmit, name, defaultValue, tooltip = '',
}) => {
    const [edit, setEdit] = useState<boolean>(false);
    const [value, setValue] = useState(defaultValue);

    useEffect(() => {
        setValue(defaultValue);
    }, [defaultValue, edit]);

    const onClick = () => {
        if (value && fieldName) handleSubmit(value, fieldName);
        setEdit(false);
    };

    const onKeyPress = (e: React.KeyboardEvent<HTMLTableHeaderCellElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (value && fieldName) handleSubmit(value, fieldName);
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
                            <IconButton
                                onClick={onClick}
                                aria-label="validate"
                            >
                                <CheckCircle
                                    className={classes.checkButton}
                                />
                            </IconButton>
                            <IconButton
                                onClick={cancelEdit}
                                aria-label="cancel"
                            >
                                <Cancel
                                    className={classes.cancelButton}
                                />
                            </IconButton>
                        </>
                    )
                    : (
                        <Tooltip title={tooltip}>
                            {defaultValue}
                        </Tooltip>
                    )}
            </InputCell>
            <TableCell>
                <IconButton
                    onClick={openEdit}
                    aria-label="edit"
                >
                    <Edit />
                </IconButton>
            </TableCell>
        </>
    );
};

interface Props {
    classes: { [key:string]: string},
    defaultValue?: string,
    fieldName?: string,
    name?: string,
    tooltip?: string | React.ReactElement<any, any>,
    handleSubmit: (value: string, fieldName: string) => void,
}

export default withStyles(styles)(EditField);

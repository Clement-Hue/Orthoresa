import React, { useState, useEffect, useCallback } from 'react';
import {
    Input, TableCell,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import {
    Cancel, CheckCircle, Edit,
} from '@material-ui/icons';
import { Tooltip } from '#share';

const styles = (theme: any) => ({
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
                    : (
                        <Tooltip title={tooltip}>
                            {defaultValue}
                        </Tooltip>
                    )}
            </InputCell>
            <TableCell>
                <Edit
                    className={classes.button}
                    onClick={openEdit}
                />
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

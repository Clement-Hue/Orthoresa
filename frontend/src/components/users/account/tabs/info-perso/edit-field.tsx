import React, { useState, useEffect, useCallback } from 'react';
import {
    IconButton,
    Input, TableCell,
} from '@mui/material';
import { withStyles } from '@mui/styles';
import {
    Cancel, CheckCircle, Edit,
} from '@mui/icons-material';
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
    classes, fieldName, handleSubmit, name, initValue, tooltip = '',
}) => {
    const [edit, setEdit] = useState<boolean>(false);
    const [value, setValue] = useState(initValue);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        setValue(initValue);
    }, [initValue, edit]);

    async function editing() {
        if (value !== undefined && fieldName) {
            setIsSubmitting(true);
            await handleSubmit(value, fieldName);
            setIsSubmitting(false);
        }
        setEdit(false);
    }

    const onClick = async () => {
        await editing();
    };

    const onKeyPress = async (e: React.KeyboardEvent<HTMLTableHeaderCellElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            await editing();
        }
    };

    const openEdit = useCallback(() => setEdit(true), [setEdit]);
    const cancelEdit = useCallback(() => setEdit(false), [setEdit]);

    return (
        <>
            <TableCell>{name}</TableCell>
            <InputCell onKeyPress={onKeyPress}>
                {edit
                    ? (
                        <>
                            <Input
                                autoFocus
                                name={fieldName}
                                disabled={isSubmitting}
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
                            {initValue}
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
    initValue?: string,
    fieldName?: string,
    name?: string,
    tooltip?: string | React.ReactElement<any, any>,
    handleSubmit: (value: string, fieldName: string) => void,
}

export default withStyles(styles)(EditField);

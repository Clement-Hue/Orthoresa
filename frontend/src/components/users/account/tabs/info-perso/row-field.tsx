import React, { useState, useCallback } from 'react';
import {
    IconButton,
    TableCell,
} from '@mui/material';
import { withStyles } from '@mui/styles';
import {
    Edit,
} from '@mui/icons-material';
import { EditField } from '#share';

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

const RowField: React.FC<Props> = ({
    classes, fieldName, onSubmit, name, initValue, tooltip = '',
}) => {
    const [edit, setEdit] = useState<boolean>(false);
    const handleValidation = async (v: string) => {
        try {
            await onSubmit?.(v, fieldName);
        } finally {
            setEdit(false);
        }
    };

    const openEdit = useCallback(() => setEdit(true), [setEdit]);
    const cancelEdit = useCallback(() => setEdit(false), [setEdit]);

    return (
        <>
            <TableCell>{name}</TableCell>
            <InputCell>
                <EditField
                    initValue={initValue}
                    edit={edit}
                    onCancel={cancelEdit}
                    onValidate={handleValidation}
                />
            </InputCell>
            <TableCell>
                {!edit && (
                    <IconButton
                        onClick={openEdit}
                        aria-label="edit"
                    >
                        <Edit />
                    </IconButton>
                )}
            </TableCell>
        </>
    );
};

interface Props {
    classes: { [key:string]: string},
    initValue?: string,
    fieldName: string,
    name?: string,
    tooltip?: string | React.ReactElement<any, any>,
    onSubmit?: (value: string, fieldName: string) => void,
}

export default withStyles(styles)(RowField);

import { Checkbox, FormControlLabel } from '@mui/material';
import React, { ChangeEvent, useState } from 'react';
import { useFormikContext } from 'formik';
import { TextField } from '#share';

const RenewField: React.FC<Props> = ({ disabled, name }) => {
    const [enableRenew, setEnableRenew] = useState(false);
    const { setFieldValue } = useFormikContext();
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setEnableRenew(e.target.checked);
        if (!e.target.checked) {
            setFieldValue(name, '');
        } else {
            setFieldValue(name, 1);
        }
    };
    return (
        <>
            <FormControlLabel
                disabled={disabled}
                control={(
                    <Checkbox
                        onChange={handleChange}
                    />
                )}
                label="Renouveler toute les semaines"
            />
            <TextField
                disabled={!enableRenew}
                name={name}
                type="number"
                margin="none"
                InputProps={{ inputProps: { min: 1, max: 20 } }}
                size="small"
                label="Nombre de semaine(s)"
            />
        </>
    );
};

interface Props {
    disabled?: boolean
    name: string
}
export default RenewField;

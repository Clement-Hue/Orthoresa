import React from 'react';
import { TextField as MuiTextField, TextFieldProps } from '@material-ui/core';
import { useField, FieldHookConfig, useFormikContext } from 'formik';

const TextField = ({
    disabled, helperText, children, ...props
}: TextFieldProps & FieldHookConfig<any>) => {
    const [field, meta] = useField(props);
    const { isSubmitting } = useFormikContext();
    const showError = meta?.touched && !!meta?.error;
    return (
        <MuiTextField
            margin="dense"
            id={props?.id ?? props?.name}
            error={showError}
            helperText={showError ? meta.error : helperText}
            disabled={disabled ?? isSubmitting}
            {...field}
            {...props}
        >
            {children}
        </MuiTextField>
    );
};

export default TextField;

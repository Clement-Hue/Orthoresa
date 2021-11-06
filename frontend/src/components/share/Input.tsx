import React from 'react';
import { TextField, TextFieldProps } from '@material-ui/core';
import { useField, FieldHookConfig, useFormikContext } from 'formik';

const Input = ({ children, ...props }: TextFieldProps) => (
    <TextField {...props}>{children}</TextField>);

const InputField = ({
    disabled, helperText, children, ...props
}: TextFieldProps & FieldHookConfig<any>) => {
    const [field, meta] = useField(props);
    const { isSubmitting } = useFormikContext();
    const showError = meta?.touched && !!meta?.error;
    return (
        <Input
            margin="dense"
            id={props?.id ?? props?.name}
            error={showError}
            helperText={showError ? meta.error : helperText}
            disabled={disabled ?? isSubmitting}
            {...field}
            {...props}
        >
            {children}
        </Input>
    );
};

export { Input, InputField };

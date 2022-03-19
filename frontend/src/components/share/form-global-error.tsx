import React from 'react';
import { useFormikContext } from 'formik';

const FormGlobalError = () => {
    const error = (useFormikContext()?.errors as any)?.common;
    return (
        <div style={{ color: 'red' }}>
            { error }
        </div>
    );
};

export default FormGlobalError;

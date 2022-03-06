import React from 'react';
import { useFormikContext } from 'formik';

const ErrorMessage = () => {
    const { errors } = useFormikContext();
    return (
        <div style={{ color: 'red' }}>
            { (errors as {[key: string]: string})?.common}
        </div>
    );
};

export default ErrorMessage;

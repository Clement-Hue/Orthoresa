import React from 'react';
import formatServError from './formatServError';

function useFormValidation(initialValues, setErrors, validator, apiCall) {
    const [values, setValues] = React.useState(initialValues);
    const [loading, setLoading] = React.useState(false);

    function handleInputChange(e) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    function handleSwitch(e) {
        setValues({ ...values, [e.target.name]: e.target.checked });
    }


    function handleEvent(data) {
        setLoading(true);
        apiCall(data).then(() => {
            setLoading(false);
        }).catch((error) => {
            setErrors(formatServError(error));
            setLoading(false);
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        const { err, data } = validator(values);
        if (err) setErrors(err);
        else handleEvent(data);
    }

    return {
        handleSwitch, handleInputChange, handleSubmit, loading, values,
    };
}

export default useFormValidation;

import { useState } from 'react';
import formatServError from './formatServError';

function useFormValidation<I, V, E>(
    initialValues: I,
    setErrors: React.Dispatch<React.SetStateAction<{}>>,
    validator: (data: I) => {err:E, data:V},
    apiCall: (data: V) => Promise<void>,
) {
    const [values, setValues] = useState<I>(initialValues);
    const [loading, setLoading] = useState(false);

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    function handleSwitch(e: React.ChangeEvent<HTMLInputElement>) {
        setValues({ ...values, [e.target.name]: e.target.checked });
    }

    function handleEvent(data: V) {
        setLoading(true);
        apiCall(data).then(() => {
            setLoading(false);
        }).catch((error) => {
            setErrors(formatServError(error));
            setLoading(false);
        });
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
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

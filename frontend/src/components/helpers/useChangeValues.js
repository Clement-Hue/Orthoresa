import React from 'react';

export default function useChangeValues(initialValues) {
    const [values, setValues] = React.useState(initialValues);

    function handleInputChange(e) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    /**
     * Change le state confirme via le switch
     */
    function handleSwitch(e) {
        setValues({ ...values, [e.target.name]: e.target.checked });
    }


    return {
        values, handleInputChange, handleSwitch,
    };
}

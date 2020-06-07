import React from 'react';
import PropTypes from 'prop-types';
import Alert from '@material-ui/lab/Alert';

const ShowErrors = ({ errors }) => (
    Object.values(errors).map((error) => (
        <Alert variant="filled" severity="error" key={error}>{error}</Alert>
    ))
);

ShowErrors.propTypes = {
    errors: PropTypes.objectOf(PropTypes.string).isRequired,
};

export default ShowErrors;

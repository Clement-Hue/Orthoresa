import React from 'react';
import Alert from '@material-ui/lab/Alert';

const ShowErrors: React.FC<Props> = ({ errors }: Props) => (
    <>
        {Object.values(errors).map((error) => (
            <Alert variant="filled" severity="error" key={error}>{error}</Alert>
        ))}
    </>
);

interface Errors {
    [key: string] : string | undefined,
}

interface Props {
    errors: Errors,
}

export default ShowErrors;

import React from 'react';
import Alert from '@material-ui/lab/Alert';

const ShowErrors: React.FC<Props> = ({ errors }: Props) => (
    <>
        {errors && Object.values(errors).map((error) => (
            <Alert variant="filled" severity="error" key={error}>{error}</Alert>
        ))}
    </>
);

interface Props {
    errors?: {[key:string]: string | undefined},
}

export default ShowErrors;

import React from 'react';
import { Alert } from '@mui/lab';

const ShowErrors: React.FC<Props> = ({ errors }: Props) => (
    <div>
        {errors && Object.values(errors).map((error) => (
            <Alert variant="filled" severity="error" key={error}>{error}</Alert>
        ))}
    </div>
);

interface Props {
    errors?: {[key:string]: string | undefined},
}

export default ShowErrors;

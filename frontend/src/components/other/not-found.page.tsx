import React from 'react';
import { Typography } from '@mui/material';

function NotFoundPage() {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
        }}
        >
            <Typography fontWeight="bold" variant="h1">404</Typography>
            <Typography variant="h4">Page non trouvé</Typography>
        </div>
    );
}

export default NotFoundPage;

import React from 'react';
import { CircularProgress, styled } from '@mui/material';

const Wrapper = styled('div')({
    display: 'flex',
    marginTop: 100,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
});

const LoadingSpinner: React.FC = () => (
    <Wrapper>
        <CircularProgress />
    </Wrapper>
);

export default LoadingSpinner;

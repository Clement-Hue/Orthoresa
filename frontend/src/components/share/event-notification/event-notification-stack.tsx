import React from 'react';
import ReactDOM from 'react-dom';
import { styled } from '@mui/styles';

const StackWrapper = styled('div')({
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    zIndex: 1300,
    bottom: 50,
    left: 10,
    position: 'fixed',
});

const EventNotificationStack: React.FC<Props> = (
    { children },
) => ReactDOM.createPortal(
    (
        <StackWrapper>
            {children}
        </StackWrapper>
    ), document.body,
);

interface Props {
    children?: React.ReactNode
}

export default EventNotificationStack;

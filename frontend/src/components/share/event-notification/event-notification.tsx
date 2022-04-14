import React, { ReactNode } from 'react';
import { styled } from '@mui/styles';
import { lighten, Slide } from '@mui/material';
import { Button } from 'components/share/button';

const Wrapper = styled('div')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    background: `linear-gradient(140deg, ${theme.palette.primary.main} 0%, 
     ${lighten(theme.palette.primary.main, 0.7)} 100%)`,
    height: 140,
    width: 200,
    padding: 13,
    boxShadow: '0px 0px 6px 3px rgba(0,0,0,0.36)',
    textAlign: 'center',
    border: '1px solid',
    borderRadius: 10,
    borderColor: theme.palette.secondary.light,
}));

export const EventTitle = styled('div')(({ theme }) => ({
    fontWeight: 'bold',
    fontFamily: 'fantasy',
    fontSize: 13,
    marginBottom: 8,
}));

export const EventBody = styled('div')({
    fontSize: 9,
    overflow: 'auto',
    marginBottom: 10,
});

export const EventNotification: React.FC<Props> = (
    {
        onClose, open, children,
        ...props
    },
) => (
    <Slide direction="right" in={open} mountOnEnter unmountOnExit>
        <Wrapper role="alertdialog" {...props}>
            {children}
            <Button
                sx={{
                    fontSize: 8, padding: 0, marginTop: 'auto',
                }}
                onClick={onClose}
                variant="contained"
            >
                Ok
            </Button>
        </Wrapper>
    </Slide>
);

interface Props extends React.ComponentProps<'div'>{
    onClose?: () => void
    open?: boolean
    children?: ReactNode
}

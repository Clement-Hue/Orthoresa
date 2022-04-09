import React from 'react';
import { styled } from '@mui/styles';
import { lighten, Slide } from '@mui/material';
import { Button } from 'components/share/button';
import ReactDOM from 'react-dom';

const Wrapper = styled('div')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    zIndex: 100,
    bottom: 50,
    left: 10,
    position: 'fixed',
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
});

const EventNotification: React.FC<Props> = (
    { onClose, open },
) => ReactDOM.createPortal(
    (
        <Slide direction="right" in={open} mountOnEnter unmountOnExit>
            <Wrapper role="alert">
                <EventTitle>
                    Nouvelle demande de rendez-vous
                </EventTitle>
                <EventBody>
                    Votre patient Michel Drucker a demandé un rendez-vous le
                    mardi 24 mars 2022 à 10h30
                </EventBody>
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
    ), document.body,
);

interface Props {
    onClose?: () => void
    open?: boolean
}

export default EventNotification;

import { EventApi } from '@fullcalendar/core';
import React, { useRef, useState } from 'react';
import {
    Card, CardContent, lighten, styled, Typography,
} from '@mui/material';
import ReactDOM from 'react-dom';
import { RendezVous } from 'types';
import { Face, Info } from '@mui/icons-material';
import moment from 'moment';

export const NewChip = styled('div')(({ theme }) => ({
    padding: 2,
    color: 'white',
    backgroundColor: theme.palette.secondary.main,
    position: 'absolute',
    fontSize: 6,
    borderRadius: 10,
    top: '-10px',
    right: 0,
    boxShadow: '0px 0px 3px 2px rgba(0,0,0,0.36)',
}));

const Popover: React.FC<PopoverProps> = ({
    data, title, timeText, pos,
    onClick,
}) => ReactDOM.createPortal(
    (
        <Card
            role="dialog"
            aria-labelledby="card-title"
            onClick={onClick}
            sx={(theme) => ({
                cursor: 'pointer',
                width: 250,
                position: 'absolute',
                'z-index': 999,
                left: pos.pageX,
                top: pos.pageY,
                borderRadius: 10,
                borderWidth: 5,
                backgroundColor: lighten(theme.palette.primary.main, 0.8),
                borderColor: theme.palette.primary.light,
                borderStyle: 'solid',
            })}
        >
            <CardContent>
                <Typography id="card-title" variant="h6" sx={{ fontWeight: 'bold' }}>
                    <Face sx={{ mr: 1 }} fontSize="large" />
                    {title}
                </Typography>
                <Typography sx={{ fontWeight: 'bold' }}>
                    {timeText}
                </Typography>
                <Typography variant="caption">
                    Pris par
                    {' '}
                    {data.takeBy === 'Doctor' ? 'vous' : 'le patient'}
                </Typography>
                {data.comment && (
                    <>
                        <Typography sx={{ mt: 1 }} style={{ fontWeight: 'bold' }}>
                            Commentaire:
                        </Typography>
                        <Typography variant="body2">
                            {data.comment}
                        </Typography>
                    </>
                )}
                {!data.confirm && (
                    <Typography component="div" sx={{ mt: 1, fontSize: 10 }}>
                        <Info fontSize="small" color="info" />
                        {' '}
                        Ce rendez-vous n'est pas confirmé
                    </Typography>
                )}
            </CardContent>
        </Card>
    ), document.body,
);
const EventContent: React.FC<Props> = ({ event, timeText }) => {
    const contentRef = useRef<HTMLDivElement>(null);
    const data: RendezVous = event.extendedProps?.data;
    const [showCard, setShowCard] = useState(false);
    const [pageX, setPageX] = useState<number>();
    const [pageY, setPageY] = useState<number>();
    const onMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
        setShowCard(true);
        setPageX(e.pageX);
        setPageY(e.pageY);
    };
    return (
        <div
            ref={contentRef}
            style={{ height: '100%', cursor: 'pointer' }}
            onMouseEnter={onMouseEnter}
            onMouseLeave={() => setShowCard(false)}
        >
            { showCard && data && event.source?.id === 'rdv' && (
                <Popover
                    title={event.title}
                    onClick={() => contentRef.current?.click()}
                    timeText={timeText}
                    pos={{ pageX: pageX!, pageY: pageY! }}
                    data={data}
                />
            ) }
            {!data?.confirm && data?.takeBy === 'Patient' && moment() < moment(data?.end) && (
                <NewChip>
                    Nouveau
                </NewChip>
            )}
            <div className="fc-event-main-frame">
                <div className="fc-event-time">{timeText}</div>
                <div className="fc-event-title-container">
                    <div className="fc-event-title fc-sticky">{event.title}</div>
                </div>
            </div>
        </div>
    );
};

interface PopoverProps {
    data: RendezVous
    title: string
    timeText: string
    onClick?: () => void
    pos: {pageX: number, pageY:number}
}

interface Props {
    event: EventApi
    timeText: string
}

export default EventContent;

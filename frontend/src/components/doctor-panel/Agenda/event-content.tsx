import { EventApi } from '@fullcalendar/core';
import React, { useState } from 'react';
import {
    Card, CardContent, lighten, Typography,
} from '@mui/material';
import ReactDOM from 'react-dom';
import { RendezVous } from 'types';
import { Face } from '@mui/icons-material';

const Popover: React.FC<PopoverProps> = ({
    data, title, timeText, pos,
}) => ReactDOM.createPortal(
    (
        <Card sx={(theme) => ({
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
            <CardContent sx={{ width: 200 }}>
                <Typography variant="h6">
                    <Face sx={{ mr: 1 }} fontSize="large" />
                    {title}
                </Typography>
                <Typography gutterBottom>
                    {timeText}
                </Typography>
                <Typography>
                    {data.comment && (
                        <span>
                            Commentaire:
                            {' '}
                            {data.comment}
                        </span>
                    )}
                </Typography>
            </CardContent>
        </Card>
    ), document.body,
);
const EventContent: React.FC<Props> = ({ event, timeText }) => {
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
            style={{ height: '100%' }}
        >
            { showCard && event.extendedProps.data && (
                <Popover
                    title={event.title}
                    timeText={timeText}
                    pos={{ pageX: pageX!, pageY: pageY! }}
                    data={event.extendedProps?.data}
                />
            ) }
            <div
                className="fc-event-main-frame"
                onMouseEnter={onMouseEnter}
                onMouseLeave={() => setShowCard(false)}
            >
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
    pos: {pageX: number, pageY:number}
}

interface Props {
    event: EventApi
    timeText: string
}

export default EventContent;

import { EventApi } from '@fullcalendar/core';
import React, { useRef, useState } from 'react';
import {
    Card, CardContent, lighten, Stack, styled, Typography,
} from '@mui/material';
import ReactDOM from 'react-dom';
import { RendezVous, UserType } from 'types';
import { Face, Info } from '@mui/icons-material';
import { isNewRdv } from 'utils';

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

const TakeByInformation = ({ takeBy }: {takeBy: UserType}) => {
    let text: string;
    if (takeBy === 'Doctor') text = 'Pris par vous';
    else text = 'Demandé par le patient';
    return (
        <Typography variant="caption">
            {text}
        </Typography>
    );
};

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
                <Stack direction="row">
                    <Face sx={{ mr: 1 }} fontSize="large" />
                    <div>
                        <Typography id="card-title" variant="h6" sx={{ fontWeight: 'bold', lineHeight: 1 }}>
                            {title}
                        </Typography>
                        <Typography sx={{ fontWeight: 'bold' }}>
                            {timeText}
                        </Typography>
                    </div>
                </Stack>
                <TakeByInformation takeBy={data.takeBy} />
                {data.comment && (
                    <>
                        <Typography sx={{ mt: 1, fontWeight: 'bold' }}>
                            Commentaire:
                        </Typography>
                        <Typography sx={{ maxHeight: 200, overflow: 'auto' }} variant="body2">
                            {data.comment}
                        </Typography>
                    </>
                )}
                {!data.confirm && (
                    <Stack spacing={1} direction="row" alignItems="center" sx={{ mt: 1 }}>
                        <Info fontSize="small" color="info" />
                        <Typography sx={{ fontSize: 10 }}>
                            Ce rendez-vous n'est pas confirmé
                        </Typography>
                    </Stack>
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
            {data && isNewRdv(data) && (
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

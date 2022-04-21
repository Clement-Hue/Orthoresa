import React, { HTMLProps, ReactNode, useState } from 'react';
import RendezVousList from 'components/doctor-panel/patient-list/patient-information/rendez-vous-list';
import { Box, lighten, styled } from '@mui/material';
import CardTitle from './card-title';

interface TabProps extends HTMLProps<HTMLSpanElement>{
    children: ReactNode
    value: number
    index: number
}

function TabPanel(props : {children: ReactNode, value: number, index: number}) {
    const { children, value, index } = props;
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`tabpanel-${index}`}
            aria-labelledby={`tab-${index}`}
        >
            {value === index && (children)}
        </div>
    );
}

const Tab = styled(({
    children, value, index, ...props
}: TabProps) => (
    <span
        aria-selected={value === index}
        role="tab"
        tabIndex={index}
        id={`tab-${index}`}
        aria-controls={`tabpanel-${index}`}
        {...props}
    >
        {children}
    </span>
))<TabProps>(({ theme, value, index }) => ({
    padding: 15,
    cursor: 'pointer',
    backgroundColor: value === index ? theme.palette.primary.light
        : lighten(theme.palette.primary.light, 0.2),
    '&:active': {
        backgroundColor: theme.palette.primary.light,
    },
    '&:hover': {
        backgroundColor: theme.palette.primary.main,
    },
}));

const RendezVousCard: React.FC = () => {
    const [tab, setTab] = useState(0);
    return (
        <Box sx={{ position: 'relative', width: '100%' }}>
            <CardTitle role="tablist">
                <Tab onClick={() => setTab(0)} index={0} value={tab}>
                    Prochain rendez-vous
                </Tab>
                <Tab onClick={() => setTab(1)} index={1} value={tab}>
                    Ancien rendez-vous
                </Tab>
            </CardTitle>
            <TabPanel value={tab} index={0}>
                <RendezVousList />
            </TabPanel>
            <TabPanel value={tab} index={1}>
                <RendezVousList />
            </TabPanel>
        </Box>
    );
};

export default RendezVousCard;

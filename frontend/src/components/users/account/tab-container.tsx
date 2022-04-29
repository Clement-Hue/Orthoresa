import React, { ReactNode, useState } from 'react';
import {
    Tabs, Typography, Tab, Container,
} from '@mui/material';
import {
    Info, Lock,
} from '@mui/icons-material';

const TabPanel: React.FC<{value:number, index:number}> = ({
    value, index, children,
}) => (
    <Typography
        component="div"
        role="tabpanel"
        hidden={value !== index}
        id={`tabpanel-${index}`}
        aria-labelledby={`tab-${index}`}
    >
        {value === index && children}
    </Typography>
);

function a11yProps(index: number) {
    return {
        id: `tab-${index}`,
        'aria-controls': `tabpanel-${index}`,
    };
}

const TabContainer: React.FC<Props> = ({
    tab1, tab2,
}) => {
    const [tabValue, setTabValue] = useState(0);

    return (
        <Container maxWidth="md">
            <Tabs
                sx={{ mb: 2 }}
                value={tabValue}
                onChange={(e, tab) => setTabValue(tab)}
                aria-label="Choisissez les paramètres à modifier"
            >
                <Tab {...a11yProps(0)} iconPosition="start" icon={<Info fontSize="small" />} label="Information personnelles" />
                <Tab {...a11yProps(1)} iconPosition="start" icon={<Lock fontSize="small" />} label="Changer de mot de passe" />
            </Tabs>

            <TabPanel value={tabValue} index={0}>
                {tab1}
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
                {tab2}
            </TabPanel>

        </Container>
    );
};

interface Props {
    tab1: ReactNode
    tab2: ReactNode
}

export default TabContainer;

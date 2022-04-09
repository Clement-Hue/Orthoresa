import React, { ReactNode, useState } from 'react';
import {
    Grid, Tabs, Typography, Box, Tab,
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
        id={`vertical-tabpanel-${index}`}
        aria-labelledby={`vertical-tab-${index}`}
    >
        {value === index && <Box pl={4}>{children}</Box>}
    </Typography>
);

const TabContainer: React.FC<Props> = ({
    tab1, tab2,
}) => {
    const [tabValue, setTabValue] = useState(0);

    return (
        <Grid marginLeft="auto" marginRight="auto" justifyContent="center" maxWidth="md" container spacing={2}>
            <Grid md={12} item>
                <Tabs
                    value={tabValue}
                    onChange={(e, tab) => setTabValue(tab)}
                    aria-label="Choisissez les paramètres à modifier"
                >
                    <Tab iconPosition="start" icon={<Info fontSize="small" />} label="Information personnelles" />
                    <Tab iconPosition="start" icon={<Lock fontSize="small" />} label="Changer de mot de passe" />
                </Tabs>
            </Grid>
            <Grid md={12} item>

                <TabPanel value={tabValue} index={0}>
                    {tab1}
                </TabPanel>

                <TabPanel value={tabValue} index={1}>
                    {tab2}
                </TabPanel>

            </Grid>
        </Grid>
    );
};

interface Props {
    tab1: ReactNode
    tab2: ReactNode
}

export default TabContainer;

import React, { ReactNode, useState } from 'react';
import {
    Grid, Tabs, Typography, Box, Tab,
} from '@material-ui/core';
import {
    Info, Lock,
} from '@material-ui/icons';
import { withStyles } from '@material-ui/core/styles';

const Mytab = withStyles({
    root: {
        maxWidth: 100,
        fontSize: 12,
    },
    selected: {
        backgroundColor: '#007bff',
        color: 'white',
    },
})(Tab);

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
        <Grid justifyContent="center" container>
            <Tabs
                orientation="vertical"
                value={tabValue}
                onChange={(e, tab) => setTabValue(tab)}
                aria-label="tab compte"
                centered
            >
                <Mytab icon={<Info fontSize="small" />} label="Informations personnelles" />
                <Mytab icon={<Lock fontSize="small" />} label="Changer de mot de passe" />
            </Tabs>
            <Grid xs={7} item>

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

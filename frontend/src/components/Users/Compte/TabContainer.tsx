import React from 'react';
import {
    Grid, Tabs, Typography, Box, Tab,
} from '@material-ui/core';
import {
    Info, Lock,
} from '@material-ui/icons';
import { withStyles } from '@material-ui/core/styles';
import { InfoPerso, ChangePassword } from './Tabs';
import { ChangeEvent, ErrorUser, UserData } from '#components/types';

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
    handleCloseAlert, errors, successMessage = false,
    handleTabChange, tabValue, handleInputChange, updateUserData,
    handleChangePassword, handleDeleteCompte, user,
}) => (
    <Grid justify="center" container>
        <Tabs
            orientation="vertical"
            value={tabValue}
            onChange={handleTabChange}
            aria-label="tab compte"
            centered
        >
            <Mytab icon={<Info fontSize="small" />} label="Informations personnelles" />
            <Mytab icon={<Lock fontSize="small" />} label="Changer de mot de passe" />
        </Tabs>
        <Grid xs={7} item>

            <TabPanel value={tabValue} index={0} aria-label="info-perso">
                <InfoPerso
                    handleSubmit={updateUserData}
                    handleDeleteCompte={handleDeleteCompte}
                    errors={errors}
                    handleCloseAlert={handleCloseAlert}
                    successMessage={successMessage}
                    user={user}
                />
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
                <ChangePassword
                    handleCloseAlert={handleCloseAlert}
                    successMessage={successMessage}
                    errors={errors}
                    handleChangePassword={handleChangePassword}
                    handleInputChange={handleInputChange}
                />
            </TabPanel>

        </Grid>
    </Grid>
);

interface Props {
    handleInputChange: (event: ChangeEvent) => void,
    handleDeleteCompte: () => void,
    handleChangePassword: (event: React.FormEvent<HTMLFormElement>) => void,
    updateUserData: (value: string, fieldName: string) => void,
    handleCloseAlert: (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => void,
    handleTabChange: (event: React.ChangeEvent<{}>, tabValue: number) => void,
    successMessage?: boolean,
    errors?: ErrorUser,
    tabValue: number,
    user?: UserData,
}

export default TabContainer;

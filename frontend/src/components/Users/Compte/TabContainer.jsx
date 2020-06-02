import React from 'react';
import PropTypes from 'prop-types';
import {
    Grid,
    Tabs,
    Typography,
    Box,
    Tab,
} from '@material-ui/core';
import {
    Info, Lock,
} from '@material-ui/icons';
import { withStyles } from '@material-ui/core/styles';
import { Feedback } from '#components/share';
import { InfoPerso, ChangePassword } from './Tabs';

const TabPanel = (props) => {
    const { children, value, index } = props;
    return (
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
};

TabPanel.propTypes = {
    value: PropTypes.number.isRequired,
    index: PropTypes.number.isRequired,
    children: PropTypes.element.isRequired,
};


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

function TabContainer(props) {
    const {
        handleCloseAlert, errors, errorIndicator, successMessage,
        handleTabChange, tabValue, handleInputChange, updateUserData,
        handleEdit, handleCancelEdit, user, fields,
        handleChangePassword, handleDeleteCompte,
    } = props;
    return (
        <Grid justify="center" container>
            <Feedback
                errors={errors}
                show={successMessage}
                handleClose={handleCloseAlert}
            />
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

                <TabPanel value={tabValue} index={0}>
                    <InfoPerso
                        handleInputChange={handleInputChange}
                        handleSubmit={updateUserData}
                        handleCancelEdit={handleCancelEdit}
                        handleDeleteCompte={handleDeleteCompte}
                        handleEdit={handleEdit}
                        user={user}
                        fields={fields}
                    />
                </TabPanel>

                <TabPanel value={tabValue} index={1}>
                    <ChangePassword
                        errorIndicator={errorIndicator}
                        handleChangePassword={handleChangePassword}
                        handleInputChange={handleInputChange}
                    />
                </TabPanel>

            </Grid>
        </Grid>
    );
}

TabContainer.propTypes = {
    handleInputChange: PropTypes.func.isRequired,
    handleCancelEdit: PropTypes.func.isRequired,
    handleDeleteCompte: PropTypes.func.isRequired,
    handleEdit: PropTypes.func.isRequired,
    handleChangePassword: PropTypes.func.isRequired,
    tabValue: PropTypes.number.isRequired,
    updateUserData: PropTypes.func.isRequired,
    handleCloseAlert: PropTypes.func.isRequired,
    errors: PropTypes.arrayOf(PropTypes.string),
    errorIndicator: PropTypes.objectOf(PropTypes.bool),
    successMessage: PropTypes.bool,
    handleTabChange: PropTypes.func.isRequired,
    user: PropTypes.objectOf(PropTypes.string).isRequired,
    fields: PropTypes.objectOf(PropTypes.bool).isRequired,
};

TabContainer.defaultProps = {
    errors: [],
    errorIndicator: {},
    successMessage: false,
};

export default TabContainer;

import React from 'react';
import PropTypes from 'prop-types';
import {
    FormControl,
    Grid,
    Input,
    InputLabel,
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
import { ButtonNormal } from '#components/share/Buttons';
import InfoPerso from './InfoPerso';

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

const styles = () => ({
    form: {
        maxWidth: '60%',
    },
});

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

function CompteContainer(props) {
    const {
        classes, handleCloseAlert, errors, errorIndicator, successMessage,
        handleTabChange, tabValue, handleInputChange, updateUserData,
        handleEdit, handleCancelEdit, user, fields, handleKeyPress,
        handleChangePassword,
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
                className={classes.tabs}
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
                        handleEdit={handleEdit}
                        user={user}
                        fields={fields}
                    />
                </TabPanel>

                <TabPanel value={tabValue} onKeyPress={handleKeyPress} index={1}>
                    <form className={classes.form} noValidate>
                        <FormControl fullWidth margin="dense" error={errorIndicator.old_password}>
                            <InputLabel htmlFor="password-input">Mot de passe actuel</InputLabel>
                            <Input
                                name="oldPassword"
                                placeholder="Entrez votre mot de passe actuel"
                                type="password"
                                id="password-input"
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl fullWidth margin="dense" error={errorIndicator.new_password}>
                            <InputLabel htmlFor="new-password-input">Nouveau mot de passe</InputLabel>
                            <Input
                                name="newPassword"
                                placeholder="Entrez votre nouveau mot de passe"
                                type="password"
                                id="new-password-input"
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl fullWidth margin="dense" error={errorIndicator.new_password}>
                            <InputLabel htmlFor="confirm-password-input">
                            Confirmez le nouveau mot de passe
                            </InputLabel>
                            <Input
                                name="confirmPassword"
                                placeholder="Confirmez votre nouveau mot de passe"
                                type="password"
                                id="confirm-password-input"
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <ButtonNormal onClick={handleChangePassword}>
                            Enregistrer
                        </ButtonNormal>
                    </form>
                </TabPanel>
            </Grid>
        </Grid>
    );
}

CompteContainer.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    handleInputChange: PropTypes.func.isRequired,
    handleCancelEdit: PropTypes.func.isRequired,
    handleEdit: PropTypes.func.isRequired,
    handleKeyPress: PropTypes.func.isRequired,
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

CompteContainer.defaultProps = {
    errors: [],
    errorIndicator: {},
    successMessage: false,
};

export default withStyles(styles)(CompteContainer);

import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
    Box,
    Button,
    FormControl,
    Grid,
    Input,
    InputLabel,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tabs,
    Typography,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import {
    Info, Lock,
} from '@material-ui/icons';
import axiosAuth from '#components/Axios';
import { Feedback } from '#components/share';
import Field from './Field';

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
    table: {
        maxWidth: '80%',
    },
    tableHead: {
        backgroundColor: '#858585',
    },
    tableRow: {
        '&:nth-of-type(odd)': {
            backgroundColor: '#ededed',
        },
        '&:hover': {
            backgroundColor: '#e5e5e5',
        },
    },
});

const SaveButton = withStyles((theme) => ({
    root: {
        backgroundColor: '#cc7000',
        borderRadius: 15,
        marginTop: theme.spacing(2),
        '&:disabled': {
            backgroundColor: '#FF8C00',
        },
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
}))(Button);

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


class ComptePage extends Component {
    constructor() {
        super();
        this.state = {
            user: {},
            fields: {
                nom: false, prenom: false, email: false, numeroTel: false,
            },
            errors: [],
            errorIndicator: {},
            successMessage: false,
            tabValue: 0,
            nom: '',
            prenom: '',
            email: '',
            numeroTel: '',
            oldPassword: '',
            newPassword: '',
            confirmPassword: '',
        };
        this.handleEdit = this.handleEdit.bind(this);
        this.handleCancelEdit = this.handleCancelEdit.bind(this);
        this.updateUserData = this.updateUserData.bind(this);
    }

    componentDidMount() {
        this.getUserData();
    }


    /**
     * Charge du serveur les informations personnelles de l'utilisateur
     */
    getUserData() {
        axiosAuth.get('/auth/user/')
            .then((response) => {
                const user = response.data;
                this.setState({
                    user,
                    nom: user.nom,
                    prenom: user.prenom,
                    email: user.email,
                    numeroTel: user.numero_tel,
                });
            });
    }

    /**
     * Passse d'un tab à un autre
     * @param event
     * @param {int} tabValue: numéro du tab selectionné
     */
    handleTabChange = (event, tabValue) => {
        this.setState({
            tabValue,
            errorIndicator: {},
            oldPassword: '',
            newPassword: '',
            confirmPassword: '',
        });
    };


    /**
     * Ferme le snackBar
     * @param event
     * @param reason
     */
    handleCloseAlert = (event, reason) => {
        if (reason === 'clickaway') return;
        this.setState({
            successMessage: false,
            errors: [],
        });
    };

    /**
     * @param  {} e
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputUserChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
        });
    };


    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleChangePassword();
        }
    };


    /**
     * Vérfie que l'ancien mot de passe est bon, si oui, change le mot
     * de passe de l'utilisateur
     */
    handleChangePassword = () => {
        const { newPassword, confirmPassword, oldPassword } = this.state;
        const errors = [];
        const errorIndicator = {};
        if (newPassword === '') {
            errorIndicator.new_password = true;
            if (errors.length === 0) errors.push('Veuillez saisir tous les champs');
        }
        if (oldPassword === '') {
            errorIndicator.old_password = true;
            if (errors.length === 0) errors.push('Veuillez saisir tous les champs');
        }
        if (newPassword !== confirmPassword) {
            errorIndicator.new_password = true;
            errors.push('Les mots de passe ne correspondent pas');
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = {
                old_password: oldPassword,
                new_password: newPassword,
            };
            this.changePassword(data);
        }
    };

    /**
     * Permet à l'utilisateur d'éditer son nom, prénoom, email et numéro de tel quand il
     * clique sur le pencil
     */
    handleEdit(field) {
        this.setState((state) => {
            const fields = { ...state.fields };
            fields[field] = true;
            return {
                fields,
            };
        });
    }

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone
     * @param {str} field: nom du champ ("nom","prenom","email","numeroTel")
     * @param {str} value: valeur du champ qui a été changé
     */
    updateUserData(field) {
        const {
            user, nom, prenom, numeroTel, email,
        } = this.state;
        const data = {
            nom, prenom, email, numero_tel: numeroTel,
        };
        axiosAuth.put('/auth/user/update/', data)
            .then(() => {
                this.setState((state) => {
                    const fields = { ...state.fields };
                    fields[field] = false;
                    return {
                        successMessage: true,
                        fields,
                        errors: [],
                        user: data,
                    };
                });
            })
            .catch((error) => {
                const errors = [];
                const listErrors = error.response.data.errors;
                listErrors.forEach((err) => {
                    errors.push(err.message);
                });
                this.setState((state) => {
                    const fields = { ...state.fields };
                    fields[field] = false;
                    return {
                        fields,
                        errors,
                        nom: user.nom,
                        prenom: user.prenom,
                        numeroTel: user.numero_tel,
                        email: user.email,
                    };
                });
            });
    }

    /**
     * Envoie au serveur le nouveau et ancine mot de passe afin de le changer
     * @param {object} data
     */
    changePassword(data) {
        axiosAuth.put('/auth/user/change_password/', data)
            .then(() => {
                this.setState({
                    successMessage: true,
                    errors: [],
                    errorIndicator: {},
                });
            })
            .catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const listErrors = error.response.data.errors;
                listErrors.forEach((err) => {
                    if (errors.length === 0) errors.push(err.message);
                    errorIndicator[err.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                });
            });
    }

    /**
     * Ferme l'input d'edition
     * @param {str} field
     */
    handleCancelEdit(field) {
        this.setState((state) => {
            const fields = { ...state.fields };
            fields[field] = false;
            return {
                fields,
            };
        });
    }

    render() {
        const {
            user, fields, tabValue, errorIndicator,
        } = this.state;
        const { errors, successMessage } = this.state;
        const { classes } = this.props;
        return (
            <Grid justify="center" container>
                <Feedback
                    errors={errors}
                    show={successMessage}
                    handleClose={this.handleCloseAlert}
                />
                <Tabs
                    orientation="vertical"
                    value={tabValue}
                    onChange={this.handleTabChange}
                    aria-label="tab compte"
                    className={classes.tabs}
                    centered
                >
                    <Mytab icon={<Info fontSize="small" />} label="Informations personnelles" />
                    <Mytab icon={<Lock fontSize="small" />} label="Changer de mot de passe" />
                </Tabs>
                <Grid xs={7} item>
                    <TabPanel value={tabValue} index={0}>
                        <TableContainer>
                            <Table size="small" className={classes.table}>
                                <TableHead>
                                    <TableRow className={classes.tableHead}>
                                        <TableCell colSpan="2"> Informations personnelles</TableCell>
                                        <TableCell colSpan="1"> Modifier</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    <TableRow className={classes.tableRow}>
                                        <Field
                                            defaultValue={user.nom}
                                            name="Nom"
                                            fieldName="nom"
                                            edit={fields.nom}
                                            handleEdit={this.handleEdit}
                                            handleCancelEdit={this.handleCancelEdit}
                                            handleSubmit={this.updateUserData}
                                            handleInputChange={this.handleInputUserChange}
                                        />
                                    </TableRow>
                                    <TableRow className={classes.tableRow}>
                                        <Field
                                            defaultValue={user.prenom}
                                            name="Prénom"
                                            fieldName="prenom"
                                            edit={fields.prenom}
                                            handleEdit={this.handleEdit}
                                            handleCancelEdit={this.handleCancelEdit}
                                            handleSubmit={this.updateUserData}
                                            handleInputChange={this.handleInputUserChange}
                                        />
                                    </TableRow>
                                    <TableRow className={classes.tableRow}>
                                        <Field
                                            defaultValue={user.email}
                                            name="Adresse email"
                                            fieldName="email"
                                            edit={fields.email}
                                            handleEdit={this.handleEdit}
                                            handleCancelEdit={this.handleCancelEdit}
                                            handleSubmit={this.updateUserData}
                                            handleInputChange={this.handleInputUserChange}
                                        />
                                    </TableRow>
                                    <TableRow className={classes.tableRow}>
                                        <Field
                                            defaultValue={user.numero_tel}
                                            name="Numéro de téléphone"
                                            fieldName="numeroTel"
                                            edit={fields.numeroTel}
                                            handleEdit={this.handleEdit}
                                            handleCancelEdit={this.handleCancelEdit}
                                            handleSubmit={this.updateUserData}
                                            handleInputChange={this.handleInputUserChange}
                                        />
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </TabPanel>

                    <TabPanel value={tabValue} onKeyPress={this.handleKeyPress} index={1}>
                        <form className={classes.form} noValidate>
                            <FormControl fullWidth margin="dense" error={errorIndicator.old_password}>
                                <InputLabel htmlFor="password-input">Mot de passe actuel</InputLabel>
                                <Input
                                    name="oldPassword"
                                    placeholder="Entrez votre mot de passe actuel"
                                    type="password"
                                    id="password-input"
                                    onChange={this.handleInputUserChange}
                                />
                            </FormControl>
                            <FormControl fullWidth margin="dense" error={errorIndicator.new_password}>
                                <InputLabel htmlFor="new-password-input">Nouveau mot de passe</InputLabel>
                                <Input
                                    name="newPassword"
                                    placeholder="Entrez votre nouveau mot de passe"
                                    type="password"
                                    id="new-password-input"
                                    onChange={this.handleInputUserChange}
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
                                    onChange={this.handleInputUserChange}
                                />
                            </FormControl>
                            <SaveButton variant="contained" onClick={this.handleChangePassword}>
                                Enregistrer
                            </SaveButton>
                        </form>
                    </TabPanel>
                </Grid>
            </Grid>
        );
    }
}

ComptePage.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
};

export default withStyles(styles)(ComptePage);

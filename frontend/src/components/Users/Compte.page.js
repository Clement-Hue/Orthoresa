import React, { Component } from 'react';
import {
    Box,
    Button,
    FormControl,
    Grid,
    Input,
    InputLabel,
    Snackbar,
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
    Cancel, CheckCircle, Edit, Info, Lock,
} from '@material-ui/icons';
import Alert from '@material-ui/lab/Alert';
import axiosAuth from '#components/Axios';

const TabPanel = (props) => {
    const {
        children, value, index, ...other
    } = props;
    return (
        <Typography
            component="div"
            role="tabpanel"
            hidden={value !== index}
            id={`vertical-tabpanel-${index}`}
            aria-labelledby={`vertical-tab-${index}`}
            {...other}
        >
            {value === index && <Box pl={4}>{children}</Box>}
        </Typography>
    );
};

const styles = (theme) => ({
    button: {
        cursor: 'pointer',
    },
    checkButton: {
        cursor: 'pointer',
        color: 'green',
        marginRight: theme.spacing(1),
        fontSize: 30,
    },
    cancelButton: {
        cursor: 'pointer',
        color: 'red',
        fontSize: 30,
    },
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

const InputCell = withStyles((theme) => ({
    root: {
        minWidth: '50%',
    },
}))(TableCell);

class ComptePage extends Component {
    constructor() {
        super();
        this.state = {
            user: {},
            fields: {
                nom: false, prenom: false, email: false, numero_tel: false,
            },
            errors: [],
            errorIndicator: {},
            success_message: false,
            tabValue: 0,
            nom: '',
            prenom: '',
            email: '',
            numero_tel: '',
            old_password: '',
            new_password: '',
            confirm_password: '',
        };
    }

    /**
     * Charge du serveur les informations personnelles de l'utilisateur
     */
    load_userDetail() {
        axiosAuth.get('/auth/user/')
            .then((response) => {
                const user = response.data;
                this.setState({
                    user,
                    nom: user.nom,
                    prenom: user.prenom,
                    email: user.email,
                    numero_tel: user.numero_tel,
                });
            })
            .catch((error) => {
                alert("Une erreur s'est produite");
            });
    }

    /**
     * Envoie au serveur le nouveau et ancine mot de passe afin de le changer
     * @param {object} data
     */
    change_password(data) {
        axiosAuth.put('/auth/user/change_password/', data)
            .then((response) => {
                this.setState({
                    success_message: true,
                    errors: [],
                    errorIndicator: {},
                    old_password: '',
                    new_password: '',
                    confirm_password: '',
                });
            })
            .catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const list_errors = error.response.data.errors;
                list_errors.forEach((error) => {
                    if (errors.length === 0) errors.push(error.message);
                    errorIndicator[error.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                });
            });
    }

    /**
     * Vérfie que l'ancien mot de passe est bon, si oui, change le mot
     * de passe de l'utilisateur
     */
    handleChangePassword = () => {
        const errors = [];
        const errorIndicator = {};
        if (this.state.new_password !== this.state.confirm_password) {
            errorIndicator.new_password = true;
            errors.push('Les mots de passe ne correspondent pas');
        }
        ['old_password', 'new_password'].forEach((field) => {
            if (this.state[field] === '') {
                errorIndicator[field] = true;
                if (errors.length === 0) errors.push('Veuillez saisir tous les champs');
            }
        });
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
            return;
        }
        const data = {
            old_password: this.state.old_password,
            new_password: this.state.new_password,
        };
        this.change_password(data);
    };

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone
     * @param {str} field: nom du champ ("nom","prenom","email","numero_tel")
     */
    update_user(field) {
        const user = { ...this.state.user };
        const fields = { ...this.state.fields };
        fields[field] = false;
        user[field] = this.state[field];
        axiosAuth.put('/auth/user/update/', user)
            .then((response) => {
                this.setState({
                    success_message: true,
                    fields,
                    errors: [],
                    user,
                });
            })
            .catch((error) => {
                const errors = [];
                const user = { ...this.state.user };
                const list_errors = error.response.data.errors;
                list_errors.forEach((error) => {
                    errors.push(error.message);
                });
                this.setState({
                    fields,
                    errors,
                    nom: user.nom,
                    prenom: user.prenom,
                    numero_tel: user.numero_tel,
                    email: user.email,
                });
            });
    }

    /**
     * Ferme l'input d'edition
     * @param {str} field
     */
    handleAnnulteEdit(field) {
        const fields = { ...this.state.fields };
        fields[field] = false;
        this.setState({
            fields,
        });
    }

    /**
     * Permet à l'utilisateur d'éditer son nom, prénoom, email et numéro de tel quand il
     * clique sur le pencil
     */
    handleEdit(field) {
        const fields = { ...this.state.fields };
        fields[field] = true;
        this.setState({
            fields,
        });
    }

    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleChangePassword();
        }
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


    /**
     * Ferme le snackBar
     * @param event
     * @param reason
     */
    handleCloseAlert = (event, reason) => {
        if (reason === 'clickaway') return;
        this.setState({
            success_message: false,
            errors: [],
        });
    };

    /**
     * Passse d'un tab à un autre
     * @param event
     * @param {int} tabValue: numéro du tab selectionné
     */
    handleTabChange = (event, tabValue) => {
        this.setState({
            tabValue,
            errorIndicator: {},
            old_password: '',
            new_password: '',
            confirm_password: '',
        });
    };


    componentDidMount() {
        this.load_userDetail();
    }

    render() {
        const {
            user, fields, tabValue, errorIndicator,
        } = this.state;
        const { errors, success_message } = this.state;
        const { classes } = this.props;
        return (
            <Grid justify="center" container>
                {errors.map((error) => (
                    <Snackbar
                        key={error}
                        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                        open={errors.length > 0}
                        autoHideDuration={3000}
                        onClose={this.handleCloseAlert}
                    >
                        <Alert onClose={this.handleCloseAlert} variant="filled" severity="error">{error}</Alert>
                    </Snackbar>
                ))}
                <Snackbar
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                    open={success_message}
                    autoHideDuration={1500}
                    onClose={this.handleCloseAlert}
                >
                    <Alert onClose={this.handleCloseAlert} variant="filled" severity="success">
                        Modification effectuée !
                    </Alert>
                </Snackbar>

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
                                        <TableCell>Nom</TableCell>
                                        <InputCell>
                                            {fields.nom
                                                ? (
                                                    <>
                                                        <Input
                                                            autoFocus
                                                            name="nom"
                                                            type="text"
                                                            defaultValue={user.nom}
                                                            onChange={this.handleInputUserChange}
                                                        />
                                                        <CheckCircle
                                                            className={classes.checkButton}
                                                            onClick={this.update_user.bind(this, 'nom')}
                                                        />
                                                        <Cancel
                                                            className={classes.cancelButton}
                                                            onClick={this.handleAnnulteEdit.bind(this, 'nom')}
                                                        />
                                                    </>
                                                )
                                                : user.nom}
                                        </InputCell>
                                        <TableCell>
                                            <Edit
                                                className={classes.button}
                                                onClick={this.handleEdit.bind(this, 'nom')}
                                            />
                                        </TableCell>
                                    </TableRow>
                                    <TableRow className={classes.tableRow}>
                                        <TableCell>Prénom</TableCell>
                                        <InputCell>
                                            {fields.prenom
                                                ? (
                                                    <>
                                                        <Input
                                                            autoFocus
                                                            name="prenom"
                                                            type="text"
                                                            defaultValue={user.prenom}
                                                            onChange={this.handleInputUserChange}
                                                        />
                                                        <CheckCircle
                                                            className={classes.checkButton}
                                                            onClick={this.update_user.bind(this, 'prenom')}
                                                        />
                                                        <Cancel
                                                            className={classes.cancelButton}
                                                            onClick={this.handleAnnulteEdit.bind(this, 'prenom')}
                                                        />
                                                    </>
                                                )
                                                : user.prenom}
                                        </InputCell>
                                        <TableCell>
                                            <Edit
                                                className={classes.button}
                                                onClick={this.handleEdit.bind(this, 'prenom')}
                                            />
                                        </TableCell>
                                    </TableRow>
                                    <TableRow className={classes.tableRow}>
                                        <TableCell>Email</TableCell>
                                        <InputCell>
                                            {fields.email
                                                ? (
                                                    <>
                                                        <Input
                                                            autoFocus
                                                            name="email"
                                                            type="text"
                                                            defaultValue={user.email}
                                                            onChange={this.handleInputUserChange}
                                                        />
                                                        <CheckCircle
                                                            className={classes.checkButton}
                                                            onClick={this.update_user.bind(this, 'email')}
                                                        />
                                                        <Cancel
                                                            className={classes.cancelButton}
                                                            onClick={this.handleAnnulteEdit.bind(this, 'email')}
                                                        />
                                                    </>
                                                )
                                                : user.email}
                                        </InputCell>
                                        <TableCell>
                                            <Edit
                                                className={classes.button}
                                                onClick={this.handleEdit.bind(this, 'email')}
                                            />
                                        </TableCell>
                                    </TableRow>
                                    <TableRow className={classes.tableRow}>
                                        <TableCell>Numéro de téléphone</TableCell>
                                        <InputCell>
                                            {fields.numero_tel
                                                ? (
                                                    <>
                                                        <Input
                                                            autoFocus
                                                            name="numero_tel"
                                                            type="text"
                                                            defaultValue={user.numero_tel}
                                                            onChange={this.handleInputUserChange}
                                                        />
                                                        <CheckCircle
                                                            className={classes.checkButton}
                                                            onClick={this.update_user.bind(this, 'numero_tel')}
                                                        />
                                                        <Cancel
                                                            className={classes.cancelButton}
                                                            onClick={this.handleAnnulteEdit.bind(this, 'numero_tel')}
                                                        />
                                                    </>
                                                )
                                                : user.numero_tel}
                                        </InputCell>
                                        <TableCell>
                                            <Edit
                                                className={classes.button}
                                                onClick={this.handleEdit.bind(this, 'numero_tel')}
                                            />
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </TabPanel>

                    <TabPanel value={tabValue} index={1}>
                        <form className={classes.form} onKeyPress={this.handleKeyPress} noValidate>
                            <FormControl fullWidth margin="dense" error={errorIndicator.old_password}>
                                <InputLabel htmlFor="password-input">Mot de passe actuel</InputLabel>
                                <Input
                                    name="old_password"
                                    placeholder="Entrez votre mot de passe actuel"
                                    type="password"
                                    id="password-input"
                                    onChange={this.handleInputUserChange}
                                />
                            </FormControl>
                            <FormControl fullWidth margin="dense" error={errorIndicator.new_password}>
                                <InputLabel htmlFor="new-password-input">Nouveau mot de passe</InputLabel>
                                <Input
                                    name="new_password"
                                    placeholder="Entrez votre nouveau mot de passe"
                                    type="password"
                                    id="new-password-input"
                                    onChange={this.handleInputUserChange}
                                />
                            </FormControl>
                            <FormControl fullWidth margin="dense" error={errorIndicator.new_password}>
                                <InputLabel htmlFor="confirm-password-input">
Confirmez le nouveau mot de
                                    passe
                                </InputLabel>
                                <Input
                                    name="confirm_password"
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

export default withStyles(styles)(ComptePage);

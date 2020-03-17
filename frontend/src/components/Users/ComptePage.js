import React, {Component} from 'react'
import {Table} from "react-bootstrap"
import {Box, Button, FormControl, Grid, Input, InputLabel, Snackbar, Tab, Tabs, Typography} from "@material-ui/core"
import {withStyles} from "@material-ui/core/styles"
import {Cancel, CheckCircle, Edit, Info, Lock} from "@material-ui/icons"
import Alert from '@material-ui/lab/Alert'
import axiosAuth from "../Axios"

const TabPanel = (props) => {
    const {children, value, index, ...other} = props;
    return (
        <Typography
            component="div"
            role="tabpanel"
            hidden={value !== index}
            id={`vertical-tabpanel-${index}`}
            aria-labelledby={`vertical-tab-${index}`}
            {...other}
        >
            {value === index && <Box p={3}>{children}</Box>}
        </Typography>
    );
};

const styles = theme => ({
    button: {
        cursor: "pointer"
    },
    checkButton: {
        cursor: "pointer",
        color: "green",
        marginRight: theme.spacing(1),
        fontSize: 30
    },
    cancelButton: {
        cursor: "pointer",
        color: "red",
        fontSize: 30
    },
    tabs: {
    }
});

const Mytab = withStyles({
    root: {
        maxWidth:100,
        fontSize:12
    },
    selected:{
        backgroundColor:"#f2c6a6",
    }
})(Tab);

class ComptePage extends Component {
    constructor() {
        super();
        this.state = {
            user: {},
            fields: {nom: false, prenom: false, email: false, numero_tel: false},
            errors: [],
            errorIndicator: {},
            success_message: false,
            tabValue: 0,
            nom: "", prenom: "", email: "", numero_tel: "",
            old_password: "", new_password: "", confirm_password: ""
        }
    }

    /**
     * Charge du serveur les informations personnelles de l'utilisateur
     */
    load_userDetail() {
        axiosAuth.get('/auth/user/')
            .then(response => {
                let user = response.data;
                this.setState({
                    user,
                    nom: user.nom, prenom: user.prenom,
                    email: user.email, numero_tel: user.numero_tel
                })
            })
            .catch(error => {
                alert("Une erreur s'est produite")
            })
    }

    /**
     * Envoie au serveur le nouveau et ancine mot de passe afin de le changer
     * @param {object} data
     */
    change_password(data) {
        axiosAuth.put("/auth/user/change_password/", data)
            .then(response => {
                this.setState({
                    success_message: true,
                    errors: [],
                    old_password: "", new_password: "", confirm_password: ""
                })
            })
            .catch(error => {
                const errors = [];
                let errorIndicator = {password: true};
                if (error.response.data.new_password !== undefined) {
                    errors.push(error.response.data.new_password[0]) // Renvoie le message d'erreur du serveur
                } else {
                    errors.push("Une erreur inconnue est survenue")
                }
                this.setState({
                    errorIndicator,
                    errors
                });
            })
    }

    /**
     * Vérfie que l'ancien mot de passe est bon, si oui, change le mot
     * de passe de l'utilisateur
     */
    handleChangePassword = () => {
        let errors = [];
        let errorIndicator = {};
        if (this.state.new_password !== this.state.confirm_password)
            errors.push("Les mots de passe ne correspondent pas");
        errorIndicator.password = true;
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors
            });
            return
        }
        const data = {
            old_password: this.state.old_password,
            new_password: this.state.new_password
        };
        this.change_password(data)
    };

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone
     * @param {str} field: nom du champ ("nom","prenom","email","numero_tel")
     */
    handleEditValidate(field) {
        let user = {...this.state.user};
        let fields = {...this.state.fields};
        fields[field] = false;
        user[field] = this.state[field];
        axiosAuth.put("/auth/user/update/", user)
            .then(response => {
                this.setState({
                    success_message: true,
                    fields,
                    errors: [],
                    user
                })
            })
            .catch(error => {
                let errors = [];
                if (errors.length === 0)
                    errors.push("Saisie invalide");
                this.setState({
                    fields,
                    errors
                });
            })
    }

    /**
     * Ferme l'input d'edition
     * @param {str} field
     */
    handleAnnulteEdit(field) {
        let fields = {...this.state.fields};
        fields[field] = false;
        this.setState({
            fields,
        })
    }

    /**
     * Permet à l'utilisateur d'éditer son nom, prénoom, email et numéro de tel quand il
     * clique sur le pencil
     */
    handleEdit(field) {
        let fields = {...this.state.fields};
        fields[field] = true;
        this.setState({
            fields,
        })
    }

    handleKeyPress = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            this.handleChangePassword()
        }
    };

    /**
     * @param  {} e
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputUserChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value
        })
    };


    handleCloseAlert = (event, reason) => {
        if (reason === "clickaway")
            return;
        this.setState({
            success_message: false,
            errors: []
        })
    };

    handleTabChange = (event, tabValue) => {
        this.setState({
            errorIndicator: {},
            tabValue
        })
    };

    componentDidMount() {
        this.load_userDetail()
    }

    render() {
        const {user, fields, tabValue, errorIndicator} = this.state;
        const {errors, success_message} = this.state;
        const {classes} = this.props;
        return (
            <Grid justify="center" container>
                {errors.map(error => (
                    <Snackbar
                        key={error}
                        anchorOrigin={{vertical: "top", horizontal: "center"}}
                        open={errors.length > 0}
                        autoHideDuration={3000}
                        onClose={this.handleCloseAlert}
                    >
                        <Alert onClose={this.handleCloseAlert} variant="filled" severity="error">{error}</Alert>
                    </Snackbar>
                ))}
                <Snackbar
                    anchorOrigin={{vertical: "top", horizontal: "center"}}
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
                    <Mytab icon={<Info/>} label="Paramètre du compte"/>
                    <Mytab icon={<Lock/>} label="Changer de mot de passe"/>
                </Tabs>
                <Grid xs={7} item>
                <TabPanel value={tabValue} index={0}>
                    <Table responsive striped bordered hover>
                        <colgroup>
                            <col width="30%"/>
                            <col width="60%"/>
                            <col width="10%"/>
                        </colgroup>
                        <thead>
                        <tr className="bg-light-gray">
                            <th colSpan="2"> Informations personnelles</th>
                            <th colSpan="1"> Modifier</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>Nom</td>
                            <td> {fields.nom ? <> <input name="nom" type="text" defaultValue={user.nom}
                                                         onChange={this.handleInputUserChange}/>
                                    <CheckCircle className={classes.checkButton}
                                                 onClick={this.handleEditValidate.bind(this, "nom")}/>
                                    <Cancel className={classes.cancelButton}
                                            onClick={this.handleAnnulteEdit.bind(this, "nom")}/> </>
                                : user.nom}</td>
                            <td><Edit className={classes.button}
                                      onClick={this.handleEdit.bind(this, "nom")}/></td>
                        </tr>
                        <tr>
                            <td>Prénom</td>
                            <td> {fields.prenom ? <> <input name="prenom" type="text"
                                                            defaultValue={user.prenom}
                                                            onChange={this.handleInputUserChange}/>
                                    <CheckCircle className={classes.checkButton}
                                                 onClick={this.handleEditValidate.bind(this, "prenom")}/>
                                    <Cancel className={classes.cancelButton}
                                            onClick={this.handleAnnulteEdit.bind(this, "prenom")}/> </>
                                : user.prenom}</td>
                            <td><Edit className={classes.button}
                                      onClick={this.handleEdit.bind(this, "prenom")}/></td>
                        </tr>
                        <tr>
                            <td>Email</td>
                            <td> {fields.email ? <> <input name="email" type="text"
                                                           defaultValue={user.email}
                                                           onChange={this.handleInputUserChange}/>
                                    <CheckCircle className={classes.checkButton}
                                                 onClick={this.handleEditValidate.bind(this, "email")}/>
                                    <Cancel className={classes.cancelButton}
                                            onClick={this.handleAnnulteEdit.bind(this, "email")}/> </>
                                : user.email}</td>
                            <td><Edit className={classes.button}
                                      onClick={this.handleEdit.bind(this, "email")}/></td>
                        </tr>
                        <tr>
                            <td>Numéro de téléphone</td>
                            <td> {fields.numero_tel ? <> <input name="numero_tel" type="text"
                                                                defaultValue={user.numero_tel}
                                                                onChange={this.handleInputUserChange}/>
                                    <CheckCircle className={classes.checkButton}
                                                 onClick={this.handleEditValidate.bind(this, "numero_tel")}/>
                                    <Cancel className={classes.cancelButton}
                                            onClick={this.handleAnnulteEdit.bind(this, "numero_tel")}/> </>
                                : user.numero_tel}</td>
                            <td><Edit className={classes.button}
                                      onClick={this.handleEdit.bind(this, "numero_tel")}/></td>
                        </tr>
                        </tbody>
                    </Table>

                </TabPanel>

                <TabPanel value={tabValue} index={1}>
                    <form style={{maxWidth:"80%"}} onKeyPress={this.handleKeyPress} noValidate>
                        <FormControl fullWidth margin="dense" error={errorIndicator.password}>
                            <InputLabel htmlFor="password-input">Mot de passe actuel</InputLabel>
                            <Input
                                name="old_password"
                                placeholder="Entrez votre mot de passe actuel"
                                type="password"
                                id="password-input"
                                onChange={this.handleInputUserChange}
                            />
                        </FormControl>
                        <FormControl fullWidth margin="dense" error={errorIndicator.password}>
                            <InputLabel htmlFor="new-password-input">Nouveau mot de passe</InputLabel>
                            <Input
                                name="new_password"
                                placeholder="Entrez votre nouveau mot de passe"
                                type="password"
                                id="new-password-input"
                                onChange={this.handleInputUserChange}
                            />
                        </FormControl>
                        <FormControl fullWidth margin="dense" error={errorIndicator.password}>
                            <InputLabel htmlFor="confirm-password-input">Confirmez le nouveau mot de passe</InputLabel>
                            <Input
                                name="confirm_password"
                                placeholder="Confirmez votre nouveau mot de passe"
                                type="password"
                                id="confirm-password-input"
                                onChange={this.handleInputUserChange}
                            />
                        </FormControl>
                        <Button color="primary" variant="contained" onClick={this.handleChangePassword}>
                            Enregistrer
                        </Button>
                    </form>
                </TabPanel>
                </Grid>
            </Grid>
        )
    }
}

export default withStyles(styles)(ComptePage);
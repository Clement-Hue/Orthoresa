import React, { Component } from 'react';
import axios from 'axios';
import { withStyles } from '@material-ui/core/styles';
import {
    Button,
    Checkbox,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    Input,
    InputAdornment,
    InputLabel,
    Link,
    MenuItem,
    Select,
} from '@material-ui/core';
import {
    Lock, Mail, Person, Phone,
} from '@material-ui/icons';
import Alert from '@material-ui/lab/Alert';
import routes from '#components/Routes';

const styles = (theme) => ({
    button: {
        backgroundColor: '#cc7000',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#FF8C00',
        },
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
    input: {
        width: '50%',
    },
    dialogActions: {
        justifyContent: 'center',
    },
});


class Inscription extends Component {
    constructor() {
        super();
        this.state = {
            email: '',
            password: '',
            password_confirm: '',
            nom: '',
            prenom: '',
            numero_tel: '',
            errors: [],
            errorIndicator: {},
            inscription_reussi: false,
            orthoIsncription: false,
            CGU: false,
            liste_ortho: [],
            ortho: '',
        };
    }

    /**
     * Inscrit l'utilistaeur dans la Base de donnée ou émet un erreur en cas
     * d'adresse mail déjà utilisé, ou mot de passe trop faible
     * @param {*} nom: nom de l'utilisateur
     * @param {*} prenom: prénom de l'utilisateur
     * @param {*} email: email de l'utilisateur
     * @param {*} numero_tel numéro de téléphone de l'utilisateur (facultatif)
     * @param {*} password: mot de passe de l'utilisateur
     */
    inscription(data) {
        let url = '/auth/registration/';
        if (this.state.orthoIsncription) {
            url = '/auth/registration/ortho/';
            delete data.ortho;
        }
        axios.post(url, data)
            .then((response) => {
                // On affiche le message de succé et on s'assure que le tab ne s'affiche pas
                this.setState({
                    inscription_reussi: true,
                });
                this.props.hidenTab();
            })
            .catch((error) => {
                // Formatage des erreurs
                const errorIndicator = {};
                const errors = [];
                const list_errors = error.response.data.errors;
                list_errors.forEach((error) => {
                    errors.push(error.message);
                    errorIndicator[error.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                });
            });
    }

    /**
     * Charge la liste des orthophonistes disponible que le patient
     * doit choisir lors de l'inscription.
     * Par défault le premier de la liste affiché est selectionné (affecté au state ortho)
     */
    load_ortho() {
        axios.get('/auth/liste_ortho/')
            .then((response) => {
                const liste_ortho = response.data;
                this.setState({
                    liste_ortho,
                    ortho: liste_ortho[0] !== undefined ? liste_ortho[0].id : '',
                });
            }).catch((error) => console.log(error));
    }


    handleOrthoInscription = () => {
        this.setState({
            orthoIsncription: true,
        });
    };

    /**
     * Vérifie le formulaire de connexion et envoie au serveur pour se connecté.
     * Emet une erreur si les mots de passes ne correspondent pas ou si tous les champs
     * ne sont pas remplis
     * @param  {} e
     */
    handleInscription = (e) => {
        const errors = [];
        const errorIndicator = { password: false };
        ['email', 'nom', 'prenom', 'password'].forEach((field) => {
            if (this.state[field] === '') {
                errorIndicator[field] = true;
                if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
            }
        });
        if (this.state.password_confirm !== this.state.password) {
            errorIndicator.password = true;
            errors.push('Les mots de passe ne correspondent pas');
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
            return;
        }
        const data = {
            nom: this.state.nom,
            prenom: this.state.prenom,
            email: this.state.email,
            numero_tel: this.state.numero_tel,
            ortho: this.state.ortho,
            password: this.state.password,
        };
        this.inscription(data);
    };

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     * @param  {} e
     */
    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value,
        });
    };

    handleCheckCGU = (e) => {
        this.setState({
            [e.target.name]: e.target.checked,
        });
    }

    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleInscription(event);
        }
    };

    /**
     * Message affiché quand l'utilisateur a réussi son inscription
     */
    SuccessMessage = () => {
        const { orthoIsncription } = this.state;
        const { classes } = this.props;
        return (
            <>
                <DialogTitle>
                    Inscription réussie
                </DialogTitle>
                <DialogContent>
                    Un email vous sera envoyé
                    lorsque
                    {' '}
                    {orthoIsncription ? "l'administrateur" : 'votre orthophoniste '}
                    {' '}
aura validé votre
                    inscription
                </DialogContent>
                <DialogActions>
                    <Button className={classes.button} variant="contained" onClick={this.props.handleClose}>
                        Fermer
                    </Button>
                </DialogActions>
            </>
        );
    };

    FormInscription = () => {
        const { errors, errorIndicator, CGU } = this.state;
        const { classes } = this.props;
        const { liste_ortho, orthoIsncription, ortho } = this.state;
        return (
            <>
                <DialogTitle id="dialog-title" onClose={this.props.handleClose}>
                    Inscrivez-vous
                    {orthoIsncription ? '' : (
                        <div className="small-text text-muted ">
                            Vous êtes orthophoniste ?
                            {' '}
                            <Link
                                component="button"
                                onClick={this.handleOrthoInscription}
                            >
                                {' '}
cliquez ici
                            </Link>
                        </div>
                    )}
                </DialogTitle>
                <DialogContent onKeyPress={this.handleKeyPress} dividers>

                    <form noValidate>
                        {errors.map((error) => (
                            <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                        ))}
                        {orthoIsncription ? '' : (
                            <FormControl fullWidth margin="dense" error={errorIndicator.ortho}>
                                <InputLabel variant="outlined" id="select-ortho-label">
Selectionnez votre
                                    orthophoniste:
                                </InputLabel>
                                <Select
                                    labelId="select-ortho-label"
                                    name="ortho"
                                    onChange={this.handleInputChange}
                                    id="select-plage"
                                    value={ortho}
                                >
                                    {liste_ortho.map((ortho, key) => (
                                        <MenuItem value={ortho.id} key={key}>
                                            {' '}
                                            {ortho.prenom}
                                            {' '}
                                            {ortho.nom}
                                            {' '}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        )}
                        <FormControl className={classes.input} margin="dense" error={errorIndicator.nom}>
                            <InputLabel htmlFor="nom-input">Nom</InputLabel>
                            <Input
                                name="nom"
                                placeholder="Entrez votre nom"
                                type="text"
                                id="nom-input"
                                onChange={this.handleInputChange}
                                startAdornment={(
                                    <InputAdornment position="start">
                                        <Person />
                                    </InputAdornment>
                                )}
                            />
                        </FormControl>
                        <FormControl className={classes.input} margin="dense" error={errorIndicator.prenom}>
                            <InputLabel htmlFor="prenom-input">Prénom</InputLabel>
                            <Input
                                name="prenom"
                                placeholder="Entrez votre prénom"
                                type="text"
                                id="prenom-input"
                                onChange={this.handleInputChange}
                                startAdornment={(
                                    <InputAdornment position="start">
                                        <Person />
                                    </InputAdornment>
                                )}
                            />
                        </FormControl>
                        <FormControl fullWidth margin="dense" error={errorIndicator.email}>
                            <InputLabel htmlFor="email-input">Adresse email</InputLabel>
                            <Input
                                name="email"
                                placeholder="Entrez votre adresse email"
                                type="email"
                                id="email-input"
                                onChange={this.handleInputChange}
                                startAdornment={(
                                    <InputAdornment position="start">
                                        <Mail />
                                    </InputAdornment>
                                )}
                            />
                        </FormControl>
                        <FormControl fullWidth margin="dense" error={errorIndicator.numero_tel}>
                            <InputLabel htmlFor="phone-input">Numéro de téléphone (Optionnel</InputLabel>
                            <Input
                                name="numero_tel"
                                placeholder="Entrez votre numéro de téléphone"
                                type="text"
                                id="phone-input"
                                onChange={this.handleInputChange}
                                startAdornment={(
                                    <InputAdornment position="start">
                                        <Phone />
                                    </InputAdornment>
                                )}
                            />
                        </FormControl>
                        <FormControl fullWidth margin="dense" error={errorIndicator.password}>
                            <InputLabel htmlFor="password-input">Mot de passe</InputLabel>
                            <Input
                                name="password"
                                placeholder="Entrez votre mot de passe"
                                type="password"
                                id="password-input"
                                onChange={this.handleInputChange}
                                startAdornment={(
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                )}
                            />
                        </FormControl>
                        <FormControl fullWidth margin="dense" error={errorIndicator.password}>
                            <InputLabel htmlFor="password-confirm-input">Confirmez votre mot de passe</InputLabel>
                            <Input
                                name="password_confirm"
                                placeholder="Confirmez votre mot de passe"
                                type="password"
                                id="password-confirm-input"
                                onChange={this.handleInputChange}
                                startAdornment={(
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                )}
                            />
                        </FormControl>
                        <FormControlLabel
                            control={(
                                <Checkbox
                                    checked={CGU}
                                    onChange={this.handleCheckCGU}
                                    name="CGU"
                                    color="primary"
                                />
                            )}
                            label={(
                                <>
J'accepte
                                    <a href={routes.cgu} target="_blank" rel="noopener noreferrer">les conditions d'utilisation</a>
                                </>
                            )}
                        />
                    </form>
                </DialogContent>
                <DialogActions className={classes.dialogActions}>
                    <Button disabled={!CGU} className={classes.button} variant="contained" onClick={this.handleInscription}>
                        S'enregistrer
                    </Button>
                </DialogActions>
            </>
        );
    }


    componentDidMount() {
        this.load_ortho();
    }

    render() {
        const { inscription_reussi } = this.state;
        return (
            <>
                {inscription_reussi
                    ? <this.SuccessMessage />
                    : <this.FormInscription />}
            </>
        );
    }
}

export default withStyles(styles)(Inscription);

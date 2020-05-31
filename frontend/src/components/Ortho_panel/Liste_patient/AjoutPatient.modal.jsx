import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Fab,
    FormControl,
    Input,
    InputAdornment,
    InputLabel,
} from '@material-ui/core';
import {
    Face, Mail, Person, PersonAdd, Phone,
} from '@material-ui/icons';
import Alert from '@material-ui/lab/Alert';
import axiosAuth from '#components/Axios';


const styles = () => ({
    dialogPaper: {
        backgroundColor: '#fcf1e9',
        borderStyle: 'solid',
        borderWidth: 10,
        borderColor: '#eca979',
        borderRadius: 30,
    },
    iconAdd: {
        backgroundColor: '#77b300',
        '&:hover': {
            backgroundColor: '#99e600',
        },
    },
    valideButton: {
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
    title: {},
    iconTitle: {
        fontSize: 40,
    },
});


class AjoutPatientModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            show: false,
            loading: false,
            errors: [],
            errorIndicator: { email: false, nom: false, prenom: false },
            email: '',
            nom: '',
            prenom: '',
            numeroTel: '',
        };
    }


    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si tous les champs obligatoires
     * sont remplis et créer les data a envoyé
     */
    handleSubmit = () => {
        const {
            nom, prenom, email, numeroTel,
        } = this.state;
        const errors = [];
        const errorIndicator = {};
        if (nom === '') {
            errorIndicator.nom = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (email === '') {
            errorIndicator.email = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (prenom === '') {
            errorIndicator.prenom = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = {
                nom, prenom, email, numero_tel: numeroTel,
            };
            this.addPatient(data);
        }
    };


    /**
     * Ajoute le patient lorsqu'on appuie sur Entré
     */
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.handleSubmit();
        }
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

    handleOpen = () => {
        this.setState({ show: true });
    };

    /**
     * Renitialise tout lorsque l'on quitte le modal
     */
    handleClose = () => {
        this.setState({
            show: false,
            errors: [],
            errorIndicator: { email: false, nom: false, prenom: false },
            email: '',
            nom: '',
            prenom: '',
            numeroTel: '',
        });
    };


    /**
     * Ajout un patietn dans la Base de donnée avec un mot de passe généré ou émet
     *  un erreur en cas d'adresse mail déjà utilisé
     * @param {*} nom: nom de l'utilisateur
     * @param {*} prenom: prénom de l'utilisateur
     * @param {*} email: email de l'utilisateur
     * @param {*} numeroTel numéro de téléphone de l'utilisateur (facultatif)
     */
    addPatient(data) {
        const { addPatient } = this.props;
        this.setState({ loading: true });
        axiosAuth.post('/ortho/patient/create/', data)
            .then((response) => {
                // Met à jour la liste des patients
                const patient = { ...response.data };
                addPatient({ patient });
                this.handleClose();
                this.setState({
                    loading: false,
                });
            })
            .catch((error) => {
                const errorIndicator = {};
                const errors = [];
                const listErrors = error.response.data.errors;
                listErrors.forEach((err) => {
                    errors.push(err.message);
                    errorIndicator[err.field] = true;
                });
                this.setState({
                    errorIndicator,
                    errors,
                    loading: false,
                });
            });
    }

    render() {
        const {
            errors, errorIndicator, show, loading,
        } = this.state;
        const { classes } = this.props;
        return (
            <>
                <Fab variant="extended" className={classes.iconAdd} onClick={this.handleOpen} aria-label="add-patient">
                    <PersonAdd />
                </Fab>
                <Dialog
                    open={show}
                    fullWidth
                    maxWidth="xs"
                    onClose={this.handleClose}
                    aria-labelledby="ajout-patient-dialog"
                    PaperProps={{
                        className: classes.dialogPaper,
                    }}
                >
                    <DialogTitle className={classes.title}>
                        <Face className={classes.iconTitle} />
                        Ajouter un patient
                    </DialogTitle>
                    <DialogContent onKeyPress={this.handleKeyPress}>
                        <form noValidate>
                            {errors.map((error) => (
                                <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                            ))}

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
                            <FormControl fullWidth margin="dense" error={errorIndicator.numeroTel}>
                                <InputLabel htmlFor="phone-input">Numéro de téléphone (Optionnel</InputLabel>
                                <Input
                                    name="numeroTel"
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

                        </form>
                    </DialogContent>
                    <DialogActions>
                        <div className="col text-muted">Un email sera envoyé au patient</div>
                        {loading ? (
                            <Button className={classes.valideButton} variant="contained" disabled>
                                <CircularProgress size={24} />
                                Ajout en cours...
                            </Button>
                        ) : (
                            <Button
                                className={classes.valideButton}
                                variant="contained"
                                onClick={this.handleSubmit}
                            >
                                Ajouter
                            </Button>
                        )}
                    </DialogActions>
                </Dialog>
            </>
        );
    }
}

AjoutPatientModal.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    addPatient: PropTypes.func.isRequired,
};

export default withStyles(styles)(AjoutPatientModal);

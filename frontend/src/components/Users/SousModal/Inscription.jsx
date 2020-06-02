import React, { Component } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
import { withStyles } from '@material-ui/core/styles';
import {
    Button,
    Checkbox,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
} from '@material-ui/core';
import routes from '#components/Routes';
import { handleError } from '#components/share/helper';
import { UserForm } from '#components/share';
import { ButtonNormal } from '#components/share/Buttons';

const styles = () => ({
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
            confirmPassword: '',
            nom: '',
            prenom: '',
            numeroTel: '',
            errors: [],
            errorIndicator: {},
            inscriptionReussi: false,
            orthoIsncription: false,
            CGU: false,
            listeOrtho: [],
            ortho: '',
        };
    }

    componentDidMount() {
        this.getOrthos();
    }

    /**
     * Charge la liste des orthophonistes disponible que le patient
     * doit choisir lors de l'inscription.
     * Par défault le premier de la liste affiché est selectionné (affecté au state ortho)
     */
    getOrthos() {
        axios.get('/auth/liste_ortho/')
            .then((response) => {
                const listeOrtho = response.data;
                this.setState({
                    listeOrtho,
                    ortho: listeOrtho[0] !== undefined ? listeOrtho[0].id : '',
                });
            }).catch((error) => console.log(error));
    }

    handleCheckCGU = (e) => {
        this.setState({
            [e.target.name]: e.target.checked,
        });
    }


    handleKeyPress = (event) => {
        const { CGU } = this.state;
        if (event.key === 'Enter' && CGU) {
            event.preventDefault();
            this.handleInscription(event);
        }
    };

    handleOrthoInscription = () => {
        this.setState({
            orthoIsncription: true,
        });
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

    /**
     * Vérifie le formulaire de connexion et envoie au serveur pour se connecté.
     * Emet une erreur si les mots de passes ne correspondent pas ou si tous les champs
     * ne sont pas remplis
     * @param  {} e
     */
    handleInscription = () => {
        const errors = [];
        const errorIndicator = { password: false };
        const {
            email, nom, prenom, password, numeroTel, ortho, confirmPassword,
        } = this.state;
        if (email === '') {
            errorIndicator.email = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (nom === '') {
            errorIndicator.nom = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (prenom === '') {
            errorIndicator.prenom = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (password === '') {
            errorIndicator.password = true;
            if (errors.length === 0) errors.push('Veuillez remplir tous les champs obligatoires');
        }
        if (confirmPassword !== password) {
            errorIndicator.password = true;
            if (errors.length === 0) errors.push('Les mots de passe ne correspondent pas');
        }
        if (errors.length > 0) {
            this.setState({
                errorIndicator,
                errors,
            });
        } else {
            const data = {
                nom, prenom, email, numero_tel: numeroTel, ortho, password,
            };
            this.inscription(data);
        }
    };

    FormInscription = () => {
        const { errors, errorIndicator, CGU } = this.state;
        const { classes, handleClose } = this.props;
        const { listeOrtho, orthoIsncription, ortho } = this.state;
        return (
            <>
                <DialogTitle id="dialog-title" onClose={handleClose}>
                    Inscrivez-vous
                    {orthoIsncription ? '' : (
                        <div className="small-text text-muted ">
                            Vous êtes orthophoniste ?
                            <Button
                                onClick={this.handleOrthoInscription}
                            >
                            cliquez ici
                            </Button>
                        </div>
                    )}
                </DialogTitle>
                <DialogContent onKeyPress={this.handleKeyPress} dividers>
                    <UserForm
                        fields={['nom', 'prenom', 'email', 'numeroTel', !orthoIsncription && 'ortho', 'password', 'confirmPassword'].filter(Boolean)}
                        ortho={ortho}
                        listeOrtho={listeOrtho}
                        errors={errors}
                        errorIndicator={errorIndicator}
                        handleInputChange={this.handleInputChange}
                    />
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
                                <a href={routes.cgu} target="_blank" rel="noopener noreferrer"> les conditions d\'utilisation</a>
                            </>
                        )}
                    />
                </DialogContent>
                <DialogActions className={classes.dialogActions}>
                    <ButtonNormal disabled={!CGU} onClick={this.handleInscription}>
                        S'enregistrer
                    </ButtonNormal>
                </DialogActions>
            </>
        );
    }

    /**
     * Message affiché quand l'utilisateur a réussi son inscription
     */
    SuccessMessage = () => {
        const { orthoIsncription } = this.state;
        const { handleClose } = this.props;
        return (
            <>
                <DialogTitle>
                    Inscription réussie
                </DialogTitle>
                <DialogContent>
                    Un email vous sera envoyé lorsque
                    {orthoIsncription ? "l'administrateur" : 'votre orthophoniste '}
                    aura validé votre inscription
                </DialogContent>
                <DialogActions>
                    <ButtonNormal onClick={handleClose}>
                        Fermer
                    </ButtonNormal>
                </DialogActions>
            </>
        );
    };

    /**
     * Inscrit l'utilistaeur dans la Base de donnée ou émet un erreur en cas
     * d'adresse mail déjà utilisé, ou mot de passe trop faible
     * @param {*} nom: nom de l'utilisateur
     * @param attrs: noom, prenom, numeroTel, password
     * @param ortho: ortho selectionné par le patient
     */
    inscription({ ortho, ...attrs }) {
        const { orthoIsncription } = this.state;
        const { hidenTab } = this.props;
        const data = attrs;
        let url = '/auth/registration/ortho/';
        if (!orthoIsncription) {
            url = '/auth/registration/';
            data.ortho = ortho;
        }
        axios.post(url, data)
            .then(() => {
                // On affiche le message de succé et on s'assure que le tab ne s'affiche pas
                this.setState({
                    inscriptionReussi: true,
                });
                hidenTab();
            })
            .catch((error) => {
                const { errors, errorIndicator } = handleError(error);
                this.setState({ errorIndicator, errors });
            });
    }


    render() {
        const { inscriptionReussi } = this.state;
        return (
            <>
                {inscriptionReussi
                    ? <this.SuccessMessage />
                    : <this.FormInscription />}
            </>
        );
    }
}

Inscription.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    hidenTab: PropTypes.func.isRequired,
    handleClose: PropTypes.func.isRequired,
};

export default withStyles(styles)(Inscription);

import React, { Component } from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    Button, Checkbox, DialogActions, DialogContent, DialogTitle, FormControlLabel,
} from '@material-ui/core';
import routes from '#components/Routes';
import * as api from '#api';
import { ButtonNormal, UserForm } from '#share';
import { formatServError, validateUser } from '#helper';
import {
    ErrorUser, UserData, UserField, ChangeEvent, OrthoData,
} from '#interfaces';

const styles = () => ({
    input: {
        width: '50%',
    },
    dialogActions: {
        justifyContent: 'center',
    },
});


class Inscription extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            email: '',
            password: '',
            confirmPassword: '',
            nom: '',
            prenom: '',
            numeroTel: '',
            errors: undefined,
            inscriptionReussi: false,
            orthoIsncription: false,
            CGU: false,
            listeOrtho: [],
            orthoId: 0,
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
    async getOrthos() {
        const listeOrtho = await api.getListOrtho();
        this.setState({
            listeOrtho,
            orthoId: listeOrtho[0] !== undefined ? listeOrtho[0].id : 0,
        });
    }

    handleCheckCGU = (e: ChangeEvent, checked: boolean) => {
        this.setState({
            CGU: checked,
        });
    }


    handleOrthoInscription = () => { this.setState({ orthoIsncription: true }); };

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     */
    handleInputChange = (e: ChangeEvent) => {
        e.preventDefault();
        this.setState<any>({ [e.target.name]: e.target.value });
    };

    /**
     * Vérifie le formulaire de connexion et envoie au serveur pour se connecté.
     * Emet une erreur si les mots de passes ne correspondent pas ou si tous les champs
     * ne sont pas remplis
     * @param  {} e
     */
    handleInscription = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const {
            email, nom, prenom, password, numeroTel, orthoId, confirmPassword,
        } = this.state;
        const { err, data } = validateUser({
            nom, prenom, email, numeroTel, orthoId, confirmPassword, password,
        });
        if (err) this.setState({ errors: err });
        else if (data) this.inscription(data);
    };

    FormInscription = () => {
        const { errors, CGU } = this.state;
        const { classes } = this.props;
        const { listeOrtho, orthoIsncription, orthoId } = this.state;
        const fields = [
            UserField.NOM, UserField.PRENOM, UserField.EMAIL, UserField.PASSWORD,
            UserField.CONFIRM_PASSWORD, UserField.NUMERO_TEL,
        ];
        if (!orthoIsncription) fields.push(UserField.ORTHO);
        return (
            <>
                <DialogTitle id="dialog-title">
                    Inscrivez-vous
                    {!orthoIsncription && (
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
                <form noValidate onSubmit={this.handleInscription}>
                    <DialogContent>
                        <UserForm
                            fields={fields}
                            orthoId={orthoId}
                            listeOrtho={listeOrtho}
                            errors={errors}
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
                        <ButtonNormal disabled={!CGU}>
                            S'enregistrer
                        </ButtonNormal>
                    </DialogActions>
                </form>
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
     * @param attrs: noom, prenom, numeroTel, password...
     * @param ortho: ortho selectionné par le patient
     */
    async inscription({ orthoId, ...attrs }: UserData) {
        const { orthoIsncription } = this.state;
        const { hiddenTab } = this.props;
        const data: UserData = attrs;
        if (!orthoIsncription) data.orthoId = orthoId;
        try {
            await api.inscription(data, orthoIsncription);
            // On affiche le message de succé et on s'assure que le tab ne s'affiche pas
            this.setState({ inscriptionReussi: true });
            hiddenTab();
        } catch (err) {
            this.setState({ errors: formatServError(err) });
        }
    }


    render() {
        const { inscriptionReussi } = this.state;
        return (
            <>
                {inscriptionReussi ? <this.SuccessMessage /> : <this.FormInscription />}
            </>
        );
    }
}

interface State {
    email: string,
    password: string,
    confirmPassword: string,
    nom: string,
    prenom: string,
    numeroTel: string,
    errors?: ErrorUser,
    inscriptionReussi: boolean,
    orthoIsncription: boolean,
    CGU: boolean,
    orthoId: number,
    listeOrtho: OrthoData[],
}

interface Props {
    classes: { [key:string]:string},
    handleClose: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    hiddenTab: () => void,
}

export default withStyles(styles)(Inscription);

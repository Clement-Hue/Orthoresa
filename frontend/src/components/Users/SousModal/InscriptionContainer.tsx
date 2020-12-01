import React, { Component } from 'react';
import * as api from '#api';
import { formatServError, validateUser } from '#helpers';
import {
    ErrorUser, UserData, ChangeEvent, OrthoData,
} from '#types';
import { SuccessMessage, FormInscription } from './Inscription';

class InscriptionContainer extends Component<Props, State> {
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
            orthoInscription: false,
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

    showOrthoInscription = () => { this.setState({ orthoInscription: true }); };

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


    /**
     * Inscrit l'utilistaeur dans la Base de donnée ou émet un erreur en cas
     * d'adresse mail déjà utilisé, ou mot de passe trop faible
     * @param attrs: noom, prenom, numeroTel, password...
     * @param ortho: ortho selectionné par le patient
     */
    async inscription({ orthoId, ...attrs }: UserData) {
        const { hiddenTab } = this.props;
        const { orthoInscription } = this.state;
        const data: UserData = attrs;
        if (!orthoInscription) data.orthoId = orthoId;
        try {
            await api.inscription(data, orthoInscription);
            // On affiche le message de succé et on s'assure que le tab ne s'affiche pas
            this.setState({ inscriptionReussi: true });
            hiddenTab();
        } catch (err) {
            this.setState({ errors: formatServError(err) });
        }
    }


    render() {
        const {
            inscriptionReussi, errors, listeOrtho, orthoId, orthoInscription,
        } = this.state;
        const { handleClose } = this.props;
        return (
            <>
                {inscriptionReussi ? (
                    <SuccessMessage
                        handleClose={handleClose}
                        orthoInscription={orthoInscription}
                    />
                )
                    : (
                        <FormInscription
                            errors={errors}
                            handleInputChange={this.handleInputChange}
                            handleInscription={this.handleInscription}
                            listeOrtho={listeOrtho}
                            showOrthoInscription={this.showOrthoInscription}
                            orthoInscription={orthoInscription}
                            orthoId={orthoId}
                        />
                    ) }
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
    orthoInscription: boolean,
    orthoId: number,
    listeOrtho: OrthoData[],
}

interface Props {
    handleClose: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    hiddenTab: () => void,
}

export default InscriptionContainer;

import React, { Component } from 'react';
import { withStyles } from '@material-ui/core/styles';
import { Fab } from '@material-ui/core'; import {
    PersonAdd,
} from '@material-ui/icons';
import AddPatient from './AddPatient';
import * as api from '#api';
import { validateUser, formatServError } from '#helpers';
import {
    Patient, ErrorUser, RegistrationData, ChangeEvent,
} from '#types';

const styles = () => ({
    iconAdd: {
        backgroundColor: '#77b300',
        '&:hover': {
            backgroundColor: '#99e600',
        },
    },
});

class AddPatientContainer extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            show: false,
            loading: false,
            errors: undefined,
            email: '',
            lastname: '',
            firstname: '',
            phoneNumber: '',
        };
    }

    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si tous les champs obligatoires
     * sont remplis et créer les data a envoyé
     */
    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const {
            lastname, firstname, email, phoneNumber,
        } = this.state;
        const { err, data } = validateUser({
            lastname, firstname, email, phoneNumber,
        });
        if (err) this.setState({ errors: err });
        else if (data) this.addPatient(data);
    };

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     * @param  {} e
     */
    handleInputChange = (e: ChangeEvent) => {
        e.preventDefault();
        this.setState<any>({ [e.target.name]: e.target.value });
    };

    handleOpen = () => {
        this.setState({ show: true });
    };

    /**
     * Renitialise tout lorsque l'on quitte le modal
     */
    handleClose = () => {
        this.setState({
            show: false, errors: undefined, email: '', lastname: '', firstname: '', phoneNumber: '',
        });
    };

    /**
     * Ajout un patietn dans la Base de donnée avec un mot de passe généré ou émet
     *  un erreur en cas d'adresse mail déjà utilisé
     * @param data: donnée de l'utilisateur
     */
    async addPatient(data: RegistrationData) {
        const { addPatient } = this.props;
        this.setState({ loading: true });
        try {
            const patient = await api.createPatient(data);
            // Met à jour la liste des patients
            addPatient({ patient });
            this.handleClose();
            this.setState({ loading: false });
        } catch (err) {
            this.setState({ errors: formatServError(err), loading: false });
        }
    }

    render() {
        const {
            errors, show, loading,
        } = this.state;
        const { classes } = this.props;
        return (
            <>
                <Fab variant="extended" className={classes.iconAdd} onClick={this.handleOpen} aria-label="add-patient">
                    <PersonAdd />
                </Fab>
                <AddPatient
                    loading={loading}
                    show={show}
                    errors={errors}
                    handleInputChange={this.handleInputChange}
                    handleClose={this.handleClose}
                    handleSubmit={this.handleSubmit}
                />
            </>
        );
    }
}

interface State {
    show: boolean,
    loading: boolean,
    errors?: ErrorUser,
    email: string,
    lastname: string,
    firstname: string,
    phoneNumber?: string,
}

interface Props {
    classes: { [key:string]: string},
    addPatient: ({ patient }: { patient: Patient; }) => void,
}

export default withStyles(styles)(AddPatientContainer);

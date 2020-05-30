import React, { Component } from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    Button,
    Chip,
    CircularProgress,
    Container,
    Grid,
    IconButton,
    Step,
    StepLabel,
    Stepper,
    Typography,
} from '@material-ui/core';
import { ArrowBackIos, ArrowForwardIos } from '@material-ui/icons';
import moment from 'moment';
import axiosAuth from '#components/Axios';

const styles = (theme) => ({
    center: {
        display: 'flex',
        textAlign: 'center',
        justifyContent: 'center',
    },
    button: {
        marginTop: theme.spacing(5),
    },
    stepper: {
        marginBottom: theme.spacing(3),
        backgroundColor: 'rgba(0, 0, 0, 0)',
    },
    centerChip: {
        textAlign: 'center',
    },
});

const ButtonClose = withStyles((theme) => ({
    root: {
        marginTop: theme.spacing(3),
        backgroundColor: '#cc7000',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#FF8C00',
        },
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
}))(Button);


const ChipDate = withStyles((theme) => ({
    root: {
        margin: theme.spacing(0.5),
        padding: theme.spacing(2),
        borderRadius: 0,
        backgroundColor: '#efb78f',
        '&:hover': {
            backgroundColor: '#c9641d',
        },
    },
}))(Chip);

const ChipHeure = withStyles((theme) => ({
    root: {
        margin: theme.spacing(0.5),
        backgroundColor: '#efb78f',
        '&:hover': {
            backgroundColor: '#c9641d',
        },
    },
}))(Chip);

class Calendrier extends Component {
    constructor() {
        super();
        this.state = {
            date: undefined,
            liste_horaire: [],
            liste_date: [],
            rangeDateSup: 5,
            rangeDateInf: 0,
            data_create_rdv: {},
            dayOff: [],
            loading: false,
            minDate: new Date(),
            maxDate: undefined,
            etapeActive: 0,
        };
        this.SwitchEtapteContent = this.SwitchEtapteContent.bind(this);
    }

    /**
     * Créer un rendez-vous lorsque le patient confirme sa prise de rendez-vous en cliquant sur
     * valider
     * Puis met à jour la liste de rendez-vous sur la page principal et affiche la message
     * de succé
     * Les data sont accessible via le state data_create_rdv
     */
    Create_Rendez_vous = () => {
        this.setState({ loading: true });
        axiosAuth.post('/calendrier/rendez_vous/create/', this.state.data_create_rdv)
            .then((response) => {
                // Met à jour la liste des futurs rendez-vous
                const nouveau_rdv = response.data;
                this.setState({
                    loading: false,
                });
                this.handleSuivant();
                this.props.new_rdv(nouveau_rdv);
            })
            .catch((error) => {
                alert('Impossible de prendre ce rendez-vous');
                this.setState({
                    loading: false,
                });
            });
    };


    /**
     * Charge la liste des horaires disponbile pour un jour donnée et met à jour
     * le state date (date choisit) et passe à l'étape 2 du stepper
     * @param {Date} date: jour sur lequel l'utilisateur à cliqué
     */
    load_listeHoraire(date) {
        axiosAuth.get(`/calendrier/heureDisponible/${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}/`)
            .then((response) => {
                this.setState({
                    liste_horaire: response.data.heure,
                    date,
                });
                this.handleSuivant();
            })
            .catch((error) => {
                alert('Impossible de charger les horaires disponibles');
            });
    }

    /**
     * Charge la plage horaire d'ouverture des rendez-vous et créer un tableau
     * des jours off
     */
    load_jourOuvert() {
        axiosAuth.get('/calendrier/jour_ouvert/')
            .then((response) => {
                const { data } = response;
                const { nb_semaineOuverte_rdv } = data;
                const dayOff = [];
                dayOff.push(0); // on ajoute dimanche
                if (!data.lundi.jourOnOff) dayOff.push(1);
                if (!data.mardi.jourOnOff) dayOff.push(2);
                if (!data.mercredi.jourOnOff) dayOff.push(3);
                if (!data.jeudi.jourOnOff) dayOff.push(4);
                if (!data.vendredi.jourOnOff) dayOff.push(5);
                if (!data.samedi.jourOnOff) dayOff.push(6);
                const maxDate = new Date(this.state.minDate);
                // Assigne le nombre de semaine ouverte à maxDate
                maxDate.setDate(maxDate.getDate() + 7 * nb_semaineOuverte_rdv);
                this.setState({
                    maxDate,
                    dayOff,
                }, () => {
                    this.load_liste_date();
                });
            })
            .catch((error) => {
                alert('Impossible de charger les créneaux disponibles');
            });
    }


    /**
     * Créer les data a envoyé au serveur pour la création de rendez-vous et passe à
     * l'étape 3 (validation) du stepper
     * @param {Date} horaire
     */
    handleClickHeure(horaire) {
        const { date } = this.state;
        horaire = moment(`${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${horaire}`).toDate();
        const data_create_rdv = { debut: horaire };
        this.setState({
            data_create_rdv,
        });
        this.handleSuivant();
    }

    /**
     * Créer la liste des dates disponibles en fonction des day-off et du
     * l'ouverture de la plage de rendez-vous
     */
    load_liste_date = () => {
        const { maxDate, dayOff } = this.state;
        let day = moment().add(1, 'days');
        const liste_date = [];
        for (let i = 1; day < maxDate;) {
            if (!(dayOff.includes(day.day()))) liste_date.push(day);
            day = moment(day).add(i, 'days');
        }
        this.setState({
            liste_date,
        });
    };

    /**
     * Première étape, l'utilisateur choisit le jour
     */
    Etape_select_date = () => {
        const { liste_date, rangeDateSup, rangeDateInf } = this.state;
        const { classes } = this.props;
        return (
            <div className={classes.centerChip}>
                <Typography>
                    Liste des jours
                </Typography>
                <IconButton hidden={rangeDateInf === 0} onClick={this.showPrecedent}>
                    <ArrowBackIos />
                </IconButton>
                {liste_date.slice(rangeDateInf, rangeDateSup).map((date, key) => (
                    <ChipDate
                        key={date}
                        onClick={this.load_listeHoraire.bind(this, date.toDate())}
                        label={moment(date).format('dddd Do MMMM')}
                    />
                ))}
                <IconButton hidden={rangeDateSup >= liste_date.length} onClick={this.showSuivant}>
                    <ArrowForwardIos />
                </IconButton>
            </div>
        );
    };

    /**
     * Seconde étape, l'utilisateur choisit l'heure
     */
    Etape_select_heure = () => {
        const { liste_horaire } = this.state;
        const { classes } = this.props;
        return (
            <div className={classes.centerChip}>
                <Typography>
                    Horaire disponible
                </Typography>
                {liste_horaire.map((horaire) => (
                    <ChipHeure
                        key={horaire}
                        className={classes.chipHeure}
                        onClick={this.handleClickHeure.bind(this, horaire)}
                        label={moment(horaire, 'HH:mm:ss').format('HH:mm')}
                    />
                ))}
            </div>
        );
    };

    /**
     * Dernière étape, l'utilistaeur doit valider le rendez-vous
     */
    Etape_validation = () => {
        let date = this.state.data_create_rdv.debut;
        date = moment(date).format('dddd DD MMMM à HH:mm');
        const { classes } = this.props;
        if (this.state.loading) {
            return (
                <div className={classes.center}>
                    <CircularProgress />
                </div>
            );
        }
        return (
            <>
                <Typography className={classes.center}>
                    Voulez-vous prendre rendez-vous avec votre orthophoniste le
                    {' '}
                    {date}
                    {' '}
?
                </Typography>
            </>
        );
    };

    /**
     * Message affiché quand le rendez-vous a été pris
     */
    Success_message = () => {
        const { classes } = this.props;
        return (
            <>
                <Typography className={classes.center}>
                    Rendez-vous pris avec succès.
                    Un email vous sera envoyé dès que votre orthophoniste aura confirmé le rendez-vous
                </Typography>
                <div className={classes.center}>
                    <ButtonClose onClick={this.props.handleClose}>
                        Fermer
                    </ButtonClose>
                </div>
            </>
        );
    };

    /**
     * Permet de switcher entre les différentes étape
     * @param {int} etape: numéro de l'étape en cours
     */
    SwitchEtapteContent({ etape }) {
        if (etape === 0) return (<this.Etape_select_date />);
        if (etape === 1) return (<this.Etape_select_heure />);
        if (etape === 2) return (<this.Etape_validation />);
        if (etape === 3) return (<this.Success_message />);
    }


    /**
     * Permet de passé à l'étape suivante
     */
    handleSuivant = () => {
        let { etapeActive } = this.state;
        etapeActive += 1;
        this.setState({
            etapeActive,
        });
    };

    /**
     * Permet de passer à l'étape précédente
     */
    handleRetour = () => {
        let { etapeActive } = this.state;
        etapeActive -= 1;
        this.setState({
            etapeActive,
        });
    };

    /**
     * Affiche les 5 jours suivant
     */
    showSuivant = () => {
        this.setState({
            rangeDateInf: this.state.rangeDateInf + 5,
            rangeDateSup: this.state.rangeDateSup + 5,
        });
    };

    /**
     * Affiche les 5 jours précédents
     */
    showPrecedent = () => {
        this.setState({
            rangeDateInf: this.state.rangeDateInf - 5,
            rangeDateSup: this.state.rangeDateSup - 5,
        });
    };

    /**
     * Liste des étapes
     */
    getEtapte = () => ['Sélectionnez une date', 'Sélectionnez une heure', 'Validation'];

    componentDidUpdate(prevProps, prevState) {
        if (prevState.loading === true) {
            this.setState({
                loading: false,
            });
        }
    }

    /**
     * Charge la liste des jours disponibles au chargement du composant
     */
    componentDidMount() {
        this.load_jourOuvert();
    }

    render() {
        const { classes } = this.props;
        const { etapeActive } = this.state;
        const etapes = this.getEtapte();
        return (
            <Container maxWidth="md">
                <Stepper className={classes.stepper} activeStep={etapeActive} alternativeLabel>
                    {etapes.map((label, index) => {
                        const etapeProps = {};
                        const labelProps = {};
                        return (
                            <Step key={label} {...etapeProps}>
                                <StepLabel {...labelProps}>{label}</StepLabel>
                            </Step>
                        );
                    })}
                </Stepper>
                <Grid justify="center" container>
                    <Grid item>
                        <this.SwitchEtapteContent etape={etapeActive} />
                        <div className={classes.center}>
                            {etapeActive === 0 || etapeActive === 3 ? '' : (
                                <Button onClick={this.handleRetour} className={classes.button}>
                                        Retour
                                </Button>
                            )}

                            {etapeActive === etapes.length - 1
                                ? (
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        onClick={this.Create_Rendez_vous}
                                        className={classes.button}
                                    >
                                        Valider
                                    </Button>
                                )
                                : ''}
                        </div>
                    </Grid>
                </Grid>
            </Container>

        );
    }
}

export default withStyles(styles)(Calendrier);

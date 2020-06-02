import React, { Component } from 'react';
import PropTypes from 'prop-types';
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

class StepperContainer extends Component {
    constructor() {
        super();
        this.state = {
            date: undefined,
            listHoraire: [],
            listDate: [],
            rangeDateSup: 5,
            rangeDateInf: 0,
            dataRdv: {},
            dayOff: [],
            loading: false,
            minDate: new Date(),
            maxDate: undefined,
            etapeActive: 0,
        };
        this.switchEtapteContent = this.switchEtapteContent.bind(this);
        this.handleClickHeure = this.handleClickHeure.bind(this);
        this.getListHoraire = this.getListHoraire.bind(this);
    }


    /**
     * Charge la liste des jours disponibles au chargement du composant
     */
    componentDidMount() {
        this.getOpenDays();
    }


    static getDerivedStateFromProps(nextProps, prevState) {
        if (prevState.loading === true) {
            return { loading: false };
        }
        return {};
    }

    /**
     * Charge la plage horaire d'ouverture des rendez-vous et créer un tableau
     * des jours off
     */
    getOpenDays() {
        const { minDate } = this.state;
        axiosAuth.get('/calendrier/jour_ouvert/')
            .then((response) => {
                const { data } = response;
                const nbOpenWeeks = data.nb_semaineOuverte_rdv;
                const dayOff = [];
                dayOff.push(0); // on ajoute dimanche
                if (!data.lundi.jourOnOff) dayOff.push(1);
                if (!data.mardi.jourOnOff) dayOff.push(2);
                if (!data.mercredi.jourOnOff) dayOff.push(3);
                if (!data.jeudi.jourOnOff) dayOff.push(4);
                if (!data.vendredi.jourOnOff) dayOff.push(5);
                if (!data.samedi.jourOnOff) dayOff.push(6);
                const maxDate = new Date(minDate);
                // Assigne le nombre de semaine ouverte à maxDate
                maxDate.setDate(maxDate.getDate() + 7 * nbOpenWeeks);
                this.setState({
                    maxDate,
                    dayOff,
                }, () => {
                    this.getListDate();
                });
            })
            .catch(() => {
                alert('Impossible de charger les créneaux disponibles');
            });
    }

    /**
     * Liste des étapes
     */
    getEtapte = () => ['Sélectionnez une date', 'Sélectionnez une heure', 'Validation'];

    /**
     * Charge la liste des horaires disponbile pour un jour donnée et met à jour
     * le state date (date choisit) et passe à l'étape 2 du stepper
     * @param {Date} date: jour sur lequel l'utilisateur à cliqué
     */
    getListHoraire(date) {
        axiosAuth.get(`/calendrier/heureDisponible/${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}/`)
            .then((response) => {
                this.setState({
                    listHoraire: response.data.heure,
                    date,
                });
                this.handleSuivant();
            })
            .catch(() => {
                alert('Impossible de charger les horaires disponibles');
            });
    }

    /**
     * Affiche les 5 jours suivant
     */
    showSuivant = () => {
        this.setState((state) => {
            const rangeDateInf = state.rangeDateInf + 5;
            const rangeDateSup = state.rangeDateSup + 5;
            return {
                rangeDateInf,
                rangeDateSup,
            };
        });
    };

    /**
     * Affiche les 5 jours précédents
     */
    showPrecedent = () => {
        this.setState((state) => {
            const rangeDateInf = state.rangeDateInf - 5;
            const rangeDateSup = state.rangeDateSup - 5;
            return {
                rangeDateInf,
                rangeDateSup,
            };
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
     * Message affiché quand le rendez-vous a été pris
     */
    successMessage = () => {
        const { classes, handleClose } = this.props;
        return (
            <>
                <Typography className={classes.center}>
                    Rendez-vous pris avec succès.
                    Un email vous sera envoyé dès que votre orthophoniste
                    aura confirmé le rendez-vous
                </Typography>
                <div className={classes.center}>
                    <ButtonClose onClick={handleClose}>
                        Fermer
                    </ButtonClose>
                </div>
            </>
        );
    };


    /**
     * Dernière étape, l'utilistaeur doit valider le rendez-vous
     */
    etapeValidation = () => {
        const { dataRdv, loading } = this.state;
        let date = dataRdv.debut;
        date = moment(date).format('dddd DD MMMM à HH:mm');
        const { classes } = this.props;
        if (loading) {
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
                    {date}
                    ?
                </Typography>
            </>
        );
    };

    /**
     * Seconde étape, l'utilisateur choisit l'heure
     */
    etapeSelectHours = () => {
        const { listHoraire } = this.state;
        const { classes } = this.props;
        return (
            <div className={classes.centerChip}>
                <Typography>
                    Horaire disponible
                </Typography>
                {listHoraire.map((horaire) => (
                    <ChipHeure
                        key={horaire}
                        className={classes.chipHeure}
                        onClick={this.handleClickHeure(horaire)}
                        label={moment(horaire, 'HH:mm:ss').format('HH:mm')}
                    />
                ))}
            </div>
        );
    };


    /**
     * Première étape, l'utilisateur choisit le jour
     */
    etapeSelectDate = () => {
        const { listDate, rangeDateSup, rangeDateInf } = this.state;
        const { classes } = this.props;
        return (
            <div className={classes.centerChip}>
                <Typography>
                    Liste des jours
                </Typography>
                <IconButton hidden={rangeDateInf === 0} onClick={this.showPrecedent}>
                    <ArrowBackIos />
                </IconButton>
                {listDate.slice(rangeDateInf, rangeDateSup).map((date) => (
                    <ChipDate
                        key={date}
                        onClick={this.getListHoraire(date.toDate())}
                        label={moment(date).format('dddd Do MMMM')}
                    />
                ))}
                <IconButton hidden={rangeDateSup >= listDate.length} onClick={this.showSuivant}>
                    <ArrowForwardIos />
                </IconButton>
            </div>
        );
    };

    /**
     * Créer la liste des dates disponibles en fonction des day-off et du
     * l'ouverture de la plage de rendez-vous
     */
    getListDate = () => {
        const { maxDate, dayOff } = this.state;
        let day = moment().add(1, 'days');
        const listDate = [];
        for (let i = 1; day < maxDate;) {
            if (!(dayOff.includes(day.day()))) listDate.push(day);
            day = moment(day).add(i, 'days');
        }
        this.setState({
            listDate,
        });
    };


    /**
     * Créer un rendez-vous lorsque le patient confirme sa prise de rendez-vous en cliquant sur
     * valider
     * Puis met à jour la liste de rendez-vous sur la page principal et affiche la message
     * de succé
     * Les data sont accessible via le state dataRdv
     */
    createRdv = () => {
        const { dataRdv } = this.state;
        const { newRdv } = this.props;
        this.setState({ loading: true });
        axiosAuth.post('/calendrier/rendez_vous/create/', dataRdv)
            .then((response) => {
                // Met à jour la liste des futurs rendez-vous
                const newRdvData = response.data;
                this.setState({
                    loading: false,
                });
                this.handleSuivant();
                newRdv(newRdvData);
            })
            .catch(() => {
                alert('Impossible de prendre ce rendez-vous');
                this.setState({
                    loading: false,
                });
            });
    };

    /**
     * Permet de switcher entre les différentes étape
     * @param {int} etape: numéro de l'étape en cours
     */
    switchEtapteContent({ etape }) {
        if (etape === 0) return (<this.etapeSelectDate />);
        if (etape === 1) return (<this.etapeSelectHours />);
        if (etape === 2) return (<this.etapeValidation />);
        if (etape === 3) return (<this.successMessage />);
        return this;
    }


    /**
     * Créer les data a envoyé au serveur pour la création de rendez-vous et passe à
     * l'étape 3 (validation) du stepper
     * @param {Date} horaire
     */
    handleClickHeure(horaire) {
        const { date } = this.state;
        const horaireFormated = moment(`${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${horaire}`).toDate();
        const dataRdv = { debut: horaireFormated };
        this.setState({
            dataRdv,
        });
        this.handleSuivant();
    }


    render() {
        const { classes } = this.props;
        const { etapeActive } = this.state;
        const etapes = this.getEtapte();
        return (
            <Container maxWidth="md">
                <Stepper className={classes.stepper} activeStep={etapeActive} alternativeLabel>
                    {etapes.map((label) => (
                        <Step key={label}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>
                <Grid justify="center" container>
                    <Grid item>
                        <this.switchEtapteContent etape={etapeActive} />
                        <div className={classes.center}>
                            {(etapeActive === 1 || etapeActive === 2) && (
                                <Button onClick={this.handleRetour} className={classes.button}>
                                        Retour
                                </Button>
                            )}

                            {etapeActive === etapes.length - 1
                                && (
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        onClick={this.createRdv}
                                        className={classes.button}
                                    >
                                        Valider
                                    </Button>
                                ) }
                        </div>
                    </Grid>
                </Grid>
            </Container>

        );
    }
}

StepperContainer.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    handleClose: PropTypes.func.isRequired,
    newRdv: PropTypes.func.isRequired,
};

export default withStyles(styles)(StepperContainer);

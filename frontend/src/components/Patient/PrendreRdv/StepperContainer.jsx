import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    Button,
    Container,
    Grid,
    Step,
    StepLabel,
    Stepper,
} from '@material-ui/core';
import moment from 'moment';
import axiosAuth from '#components/Axios';
import StepSwitch from './StepSwitch';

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


class StepperContainer extends Component {
    constructor() {
        super();
        this.state = {
            date: undefined,
            listHoraire: [],
            listDate: [],
            dataRdv: {},
            dayOff: [],
            loading: false,
            minDate: new Date(),
            maxDate: undefined,
            etapeActive: 0,
        };
        this.handleClickHeure = this.handleClickHeure.bind(this);
        this.getListHoraire = this.getListHoraire.bind(this);
        this.createRdv = this.createRdv.bind(this);
        this.handleSuivant = this.handleSuivant.bind(this);
        this.handleRetour = this.handleRetour.bind(this);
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
    getEtape = () => ['Sélectionnez une date', 'Sélectionnez une heure', 'Validation'];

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
     * Créer la liste des dates disponibles en fonction des day-off et du
     * l'ouverture de la plage de rendez-vous
     */
    getListDate() {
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
    }


    /**
     * Permet de passé à l'étape suivante
     */
    handleSuivant() {
        this.setState((state) => {
            const etapeActive = state.etapeActive + 1;
            return {
                etapeActive,
            };
        });
    }

    /**
     * Permet de passer à l'étape précédente
     */
    handleRetour() {
        this.setState((state) => {
            const etapeActive = state.etapeActive - 1;
            return {
                etapeActive,
            };
        });
    }

    /**
     * Créer un rendez-vous lorsque le patient confirme sa prise de rendez-vous en cliquant sur
     * valider
     * Puis met à jour la liste de rendez-vous sur la page principal et affiche la message
     * de succé
     * Les data sont accessible via le state dataRdv
     */
    createRdv() {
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
        const { classes, handleClose } = this.props;
        const {
            etapeActive, loading, listDate, listHoraire, dataRdv,
        } = this.state;
        const etapes = this.getEtape();
        const date = moment(dataRdv.debut).format('dddd DD MMMM à HH:mm');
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
                        <StepSwitch
                            etape={etapeActive}
                            classes={classes}
                            loading={loading}
                            listDate={listDate}
                            date={date}
                            listHoraire={listHoraire}
                            handleClose={handleClose}
                            handleSelectDate={this.getListHoraire}
                            handleSelectHours={this.handleClickHeure}
                            handleValidation={this.createRdv}
                        />
                        <div className={classes.center}>
                            {(etapeActive > 0 && etapeActive < 3) && (
                                <Button onClick={this.handleRetour} className={classes.button}>
                                        Retour
                                </Button>
                            )}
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

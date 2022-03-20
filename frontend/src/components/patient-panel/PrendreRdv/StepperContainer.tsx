import React, { Component } from 'react';
import { withStyles } from '@mui/styles';
import {
    Button, Container, Grid, SnackbarCloseReason, Step, StepLabel, Stepper,
} from '@mui/material';
import moment from 'moment';
import { Reservation } from 'types';
import * as api from 'api';
import { formatServError } from 'helper';
import { Theme } from '@mui/material/styles';
import StepSwitch from './StepSwitch';
import { Feedback } from '#share';

/**
 * Liste des étapes
 */
const stepList = ['Sélectionnez une date', 'Sélectionnez une heure', 'Validation'];

const styles = (theme: Theme) => ({
    center: {
        display: 'flex',
        textAlign: 'center' as const,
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
        textAlign: 'center' as const,
    },
});

class StepperContainer extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            errors: undefined,
            date: undefined,
            listHoraire: [],
            listDate: [],
            dataRdv: undefined,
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
        this.handleCloseAlert = this.handleCloseAlert.bind(this);
    }

    /**
     * Charge la liste des jours disponibles au chargement du composant
     */
    componentDidMount() {
        this.getOpenDays();
    }

    static getDerivedStateFromProps(nextProps: Props, prevState: State) {
        if (prevState.loading) return { loading: false };
        return {};
    }

    /**
     * Charge la plage horaire d'ouverture des rendez-vous et créer un tableau
     * des jours off
     */
    async getOpenDays() {
        const { minDate } = this.state;
        const data = await api.getOpenDays();
        const dayOff: number[] = [];
        ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'].forEach((jour, index) => {
            if (!data[jour]?.jourOnOff) dayOff.push(index);
        });
        const nbOpenWeeks = data.nbOpenWeek;
        const maxDate = new Date(minDate);
        // Assigne le nombre de semaine ouverte à maxDate
        maxDate.setDate(maxDate.getDate() + 7 * nbOpenWeeks);
        this.setState({ maxDate, dayOff }, () => { this.getListDate(); });
    }

    /**
     * Charge la liste des horaires disponbile pour un jour donnée et met à jour
     * le state date (date choisit) et passe à l'étape 2 du stepper
     * @param {Date} date: jour sur lequel l'utilisateur à cliqué
     */
    async getListHoraire(date: Date) {
        try {
            const listHoraire = await api.getListHoraire(
                date.getFullYear(),
                date.getMonth() + 1,
                date.getDate(),
            );
            this.setState({ listHoraire, date });
            this.handleSuivant();
        } catch (err) {
            this.setState({ errors: formatServError(err) });
        }
    }

    /**
     * Créer la liste des dates disponibles en fonction des day-off et du
     * l'ouverture de la plage de rendez-vous
     */
    getListDate() {
        const { maxDate, dayOff } = this.state;
        let day = moment().add(1, 'days');
        const listDate = [];
        for (let i = 1; day < moment(maxDate);) {
            if (!(dayOff.includes(day.day()))) listDate.push(day);
            day = moment(day).add(i, 'days');
        }
        this.setState({ listDate });
    }

    handleCloseAlert(event: Event | React.SyntheticEvent<any, Event>, reason: SnackbarCloseReason) {
        if (reason === 'clickaway') return;
        this.setState({ errors: undefined });
    }

    /**
     * Permet de passé à l'étape suivante
     */
    handleSuivant() {
        this.setState((state) => {
            const etapeActive = state.etapeActive + 1;
            return { etapeActive };
        });
    }

    /**
     * Permet de passer à l'étape précédente
     */
    handleRetour() {
        this.setState((state) => {
            const etapeActive = state.etapeActive - 1;
            return { etapeActive };
        });
    }

    /**
     * Créer un rendez-vous lorsque le patient confirme sa prise de rendez-vous en cliquant sur
     * valider
     * Puis met à jour la liste de rendez-vous sur la page principal et affiche la message
     * de succé
     * Les data sont accessible via le state dataRdv
     */
    async createRdv() {
        const { dataRdv } = this.state;
        const { newRdv } = this.props;
        if (!dataRdv) return;
        this.setState({ loading: true });
        try {
            // Met à jour la liste des futurs rendez-vous
            const newRdvData = await api.makeReservation(dataRdv);
            this.setState({ loading: false });
            this.handleSuivant();
            newRdv(newRdvData);
        } catch (err) {
            this.setState({ loading: false, errors: formatServError(err) });
        }
    }

    /**
     * Créer les data a envoyé au serveur pour la création de rendez-vous et passe à
     * l'étape 3 (validation) du stepper
     */
    handleClickHeure(horaire: string) {
        const { date } = this.state;
        if (!date) return;
        const horaireFormated = moment(`${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${horaire}`).toDate();
        const dataRdv = { start: horaireFormated };
        this.setState({ dataRdv });
        this.handleSuivant();
    }

    render() {
        const { classes, handleClose } = this.props;
        const {
            etapeActive, loading, listDate, listHoraire, dataRdv, errors,
        } = this.state;
        const date = moment(dataRdv?.start).format('dddd DD MMMM à HH:mm');
        return (
            <Container maxWidth="md">
                <Feedback
                    errors={errors}
                    handleClose={this.handleCloseAlert}
                />
                <Stepper className={classes.stepper} activeStep={etapeActive} alternativeLabel>
                    {stepList.map((label) => (
                        <Step key={label}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>
                <Grid justifyContent="center" container>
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

interface State {
    date?: Date,
    listHoraire: Array<string>, // format HH:mm:ss
    listDate: Array<moment.Moment>,
    dataRdv?: { start: Date },
    dayOff: Array<number>,
    loading: boolean
    minDate: Date,
    maxDate?: Date,
    etapeActive: number,
    errors?: { [key:string]: string | undefined},
}

interface Props {
    handleClose: () => void,
    newRdv: (newRdv: Reservation) => void,
    classes: { [key:string]: string },
}

export default withStyles(styles)(StepperContainer);

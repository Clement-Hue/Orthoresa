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
            dataRdv: undefined,
            loading: false,
            etapeActive: 0,
            horaires: [],
            dates: {},
        };
        this.handleClickHeure = this.handleClickHeure.bind(this);
        this.createRdv = this.createRdv.bind(this);
        this.handleSuivant = this.handleSuivant.bind(this);
        this.handleRetour = this.handleRetour.bind(this);
        this.handleCloseAlert = this.handleCloseAlert.bind(this);
        this.handleClickDate = this.handleClickDate.bind(this);
    }

    /**
     * Charge la liste des jours disponibles au chargement du composant
     */
    componentDidMount() {
        this.getSchedules();
    }

    async getSchedules() {
        const dates: {[key:string]: string[]} = {};
        const data = await api.getSchedules();
        data.forEach((datetime) => {
            const date = moment(datetime).format('YYYY-MM-DD');
            const time = moment(datetime).format('HH:mm');
            dates[date] = [...(dates[date] ?? []), time];
        });
        this.setState({ dates });
    }

    static getDerivedStateFromProps(nextProps: Props, prevState: State) {
        if (prevState.loading) return { loading: false };
        return {};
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
        const formatedDate = moment(date).format('YYYY-MM-DD');
        const horaireFormated = moment(`${formatedDate} ${horaire}`).toDate();
        const dataRdv = { start: horaireFormated };
        this.setState({ dataRdv });
        this.handleSuivant();
    }

    handleClickDate(date: Date) {
        this.setState((state) => ({ horaires: state.dates[moment(date).format('YYYY-MM-DD')], date }));
        this.handleSuivant();
    }

    render() {
        const { classes, handleClose } = this.props;
        const {
            etapeActive, loading, dataRdv, errors, dates, horaires,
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
                            listDate={Object.keys(dates)}
                            date={date}
                            listHoraire={horaires}
                            handleClose={handleClose}
                            handleSelectDate={this.handleClickDate}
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
    dates: {[key:string]: string[]}
    horaires: string[]
    dataRdv?: { start: Date },
    loading: boolean
    etapeActive: number,
    errors?: { [key:string]: string | undefined},
}

interface Props {
    handleClose: () => void,
    newRdv: (newRdv: Reservation) => void,
    classes: { [key:string]: string },
}

export default withStyles(styles)(StepperContainer);

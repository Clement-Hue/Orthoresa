import React, { Component } from 'react';
import { withStyles } from "@material-ui/core/styles";
import {Spinner, Modal,Table} from 'react-bootstrap';
import {CircularProgress,Typography,Stepper, Step ,StepLabel , Button , Container } from "@material-ui/core"
import Calendar from 'react-calendar'
import moment from 'moment'
import axiosAuth from "../Axios"
import 'moment/locale/fr';

const styles = theme => ({
    calendrier: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing(3)
    },
    center:{
        display: 'flex',
        textAlign: "center",
        justifyContent: 'center',
    },
    button: {
        marginTop: theme.spacing(5),
        marginRight: theme.spacing(3)
      },
    buttonClose: {
        marginTop: theme.spacing(3),
        backgroundColor: "#cc7000",
        borderRadius:15,
        "&:disabled": {
            backgroundColor: "#FF8C00"
        },
        "&:hover":{
            backgroundColor: "#ffa333"
        }
    },
    stepper: {
        backgroundColor: "#efb78f",
        borderRadius:25,
        marginBottom: theme.spacing(5)
    }
})

class Calendrier extends Component 
{
    constructor(){
        super()
        this.state = {
            date: undefined,
            liste_horaire: [],
            data_create_rdv : {},
            showModalValidation: false,
            dayOff: [],
            loading: false,
            rdv_id_annule: undefined,
            minDate: new Date(),
            maxDate: undefined,
            etapeActive:0,
        }
    }

    /**
     * Créer un rendez-vous lorsque le patient confirme sa prise de rendez-vous en cliquant sur
     * valider 
     * Puis met à jour la liste d'horaire et de rendez-vous
     * Les data sont accessible via le state data_create_rdv
     */
    Create_Rendez_vous = () => {
        this.setState({loading:true})
        axiosAuth.post("/calendrier/rendez_vous/create/",this.state.data_create_rdv)
            .then(response => {
                // Met à jour la liste d'horaire et la liste de futur rendez-vous
                const nouveau_rdv = response.data
                this.setState({
                    loading:false
                })
                this.handleSuivant()
                this.props.new_rdv(nouveau_rdv)
            })
            .catch(error => {
                console.log(error.response)
                alert("Impossible de prendre ce rendez-vous")
                this.setState({
                    loading:false
                })
            })
    }



    /**
     * Charge la liste des horaires disponbile pour un jour donnée et met à jour
     * le state date (date choisit)
     * @param {Date} date:  jour sur lequel l'utilisateur à cliqué
     */
    load_listeHoraire = date => {
        axiosAuth.get(`/calendrier/heureDisponible/${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}/`)
            .then(response => {
                this.setState({
                    liste_horaire: response.data.heure,
                    date
                })
                this.handleSuivant()
            })
            .catch(error => {
                console.log(error.response)
            })
    }

    /**
     * Charge la plage horaire d'ouverture des rendez-vous et créer un tableau des jours off
     * pour les afficher grisé
     */
    load_jourOuvert (){
        axiosAuth.get("/calendrier/jour_ouvert/")
            .then(response => {
                const {data} = response
                const {nb_semaineOuverte_rdv} = data
                let dayOff = []
                dayOff.push(0) // on ajoute dimanche
                if (!data.lundi.jourOnOff)
                    dayOff.push(1)
                if (!data.mardi.jourOnOff)
                    dayOff.push(2)
                if (!data.mercredi.jourOnOff)
                    dayOff.push(3)
                if (!data.jeudi.jourOnOff)
                    dayOff.push(4)
                if (!data.vendredi.jourOnOff)
                    dayOff.push(5)
                if (!data.samedi.jourOnOff)
                    dayOff.push(6)
                let maxDate = new Date(this.state.minDate)
                // Assigne le nombre de semaine ouverte à maxDate
                maxDate.setDate(maxDate.getDate() + 7*nb_semaineOuverte_rdv)
                this.setState({
                    maxDate,
                    dayOff
                })
            })
            .catch(error => {
                console.log(error)
            })
    }

    /**
     * Désactive la possiblité de prendre rendez-vous le dimanche et les
     * jour offs de l'ortho 
     */
    disableDays = ({activeStartDate, date, view }) =>{
        return (
            this.state.dayOff.includes(date.getDay())
        )
    }

    

    /**
     * Créer les data a envoyé au serveur pour la création de rendez-vous et passe à 
     * l'étape de validation
     * @param {Date} horaire 
     */
    handleClickHeure  (horaire) {
        const date = this.state.date
        horaire = moment(`${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${horaire}`).toDate()
        const data_create_rdv = {debut: horaire}
        this.setState({
            data_create_rdv,
        })
        this.handleSuivant()
    }

    /**
     * Première étape, l'utilisateur choisit le jour
     */
    Etape_select_date = () => {
        const {classes} = this.props
        return (
            <div className={classes.calendrier}>
            <Calendar
                onClickDay = {this.load_listeHoraire}
                minDetail = "month"
                tileDisabled = {this.disableDays}
                minDate = {this.state.minDate}
                maxDate = {this.state.maxDate}
            />
            </div>
        )
    }

    /**
     * Seconde étape, l'utilisateur choisit l'heure
     */
    Etape_select_heure = () => {
        const {liste_horaire} = this.state
        return (
        <Table striped bordered hover size="sm">
            <thead>
                <tr>
                    <th>Horaire disponible </th>
                </tr>
            </thead>
            <tbody>
                {liste_horaire.map(horaire => (
                    <tr key={horaire} className="cursor-pointer" onClick={this.handleClickHeure.bind(this,horaire)}>
                        <td> {moment(horaire,"HH:mm:ss").format("HH:mm")} </td>
                    </tr>
                ))}
            </tbody>
        </Table>
        )
    }

    /**
     * Dernière étape, l'utilistaeur doit valider le rendez-vous
     */
    Etape_validation = () => {
        let heure = this.state.data_create_rdv.debut
        heure = moment(heure).format("DD MMMM à HH:mm")
        const {classes} = this.props
        if (this.state.loading)
            return (
                <div className={classes.center}>
                    <CircularProgress />
                </div>
            )
        return (
            <>
            <Typography className={classes.center}>
            Voulez-vous prendre rendez-vous avec votre orthophoniste le {heure} ?
            </Typography>
          </>
        )
    }

    /**
     * Message affiché quand le rendez-vous a été pris
     */
    Success_message = () => {
        const {classes} = this.props
        return (
            <>
            <Typography className={classes.center}>
            Rendez-vous prit avec succès.
            Un email vous sera envoyé quand votre orthophoniste aura confirmé votre rendez-vous 
            </Typography>
            <div className={classes.center}>
                <Button className={classes.buttonClose} onClick={this.props.handleClose}>
                    Fermer
                </Button>
            </div>
            </>
        )
    }

    /**
     * Permet de switcher entre les différentes étape
     * @param {int} etape: numéro de l'étape en cours
     */
    getEtapteContent = (etape)  => {
        if (etape === 0)
            return <this.Etape_select_date/>
        else if (etape === 1)
            return <this.Etape_select_heure/>
        else if (etape === 2)
            return <this.Etape_validation/>
        else if (etape === 3)
            return <this.Success_message/>
      }


    /**
     * Permet de passé à l'étape suivante
     */
    handleSuivant = () => {
        let {etapeActive} = this.state
        etapeActive += 1
        this.setState({
            etapeActive,
        })
    }
    
    /**
     * Permet de passer à l'étape précédente
     */
    handleRetour = () => {
        let {etapeActive} = this.state
        etapeActive -= 1
        this.setState({
            etapeActive
        })
      }

    /**
     * Liste des étapes
     */
    getEtapte = () => {
        return ["Sélectionnez une date", "Sélectionnez une heure","Validation"]
    }

    componentDidUpdate(prevProps,prevState){
        if (prevState.loading === true){
            this.setState({
                loading:false
            })
        }
    }

    componentDidMount(){
        this.load_jourOuvert()
    }

  render()
  {
    const {classes} = this.props
    const {etapeActive} = this.state
    const etapes = this.getEtapte()
    return ( <>
            <Container  maxWidth="sm">
                    <Stepper className={classes.stepper} activeStep={etapeActive}>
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
                    {this.getEtapteContent(etapeActive)}
                    <div className={classes.center}>
                        {etapeActive === 0 || etapeActive === 3 ? "" :
                        <Button onClick={this.handleRetour} className={classes.button}>
                            Retour 
                        </Button>
                        }

                        {etapeActive === etapes.length -1 ? 
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={this.Create_Rendez_vous}
                            className={classes.button}
                        >
                            Valider
                        </Button>
                    :""}
                    </div>
            </Container>
        </>
    );
  }
}

export default withStyles(styles)(Calendrier);

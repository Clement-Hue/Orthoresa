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
            liste_futurRdv: [],
            data_create_rdv : {},
            showModalValidation: false,
            messageModal : "validation",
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
     * valider dans le messageModal : "validation".
     * Puis met à jour la liste d'horaire et de rendez-vous
     * Les data sont accessible via le state data_create_rdv
     */
    Create_Rendez_vous = () => {
        this.setState({loading:true})
        axiosAuth.post("/calendrier/rendez_vous/create/",this.state.data_create_rdv)
            .then(response => {
                // Met à jour la liste d'horaire et la liste de futur rendez-vous
                const nouveau_rdv = response.data
                if (this.state.date !== undefined)
                    this.load_listeHoraire(this.state.date)
                this.setState({
                    messageModal: "confirmation",
                    liste_futurRdv: [...this.state.liste_futurRdv,nouveau_rdv],
                    loading:false
                })
            })
            .catch(error => {
                console.log(error.response)
                alert("Impossible de prendre ce rendez-vous")
            })
    }

    /**
     *  Annule un rendez-vous, et réaffiche la liste des rendez-vous et horaire mis à jour 
     * @param {int} rdv_id: id du rendez-vous à annuler
     */
    Annule_Rendez_vous (rdv_id) {
        if (!confirm(`Êtes-vous sûr de vouloir annuler ce rendez-vous ?`))
            return
        this.setState({loading:true, rdv_id_annule: rdv_id})
        axiosAuth.delete(`/calendrier/rendez_vous/${rdv_id}/annulation/`)
            .then(response => {
                // Suppression du rendez-vous de la liste
                let index = this.state.liste_futurRdv.findIndex(rdv => rdv.id == rdv_id);
                let liste_futurRdv = [...this.state.liste_futurRdv];
                liste_futurRdv.splice(index,1);
                // Met à jour les horaires
                if (this.state.date !== undefined)
                    this.load_listeHoraire(this.state.date)
                this.setState({
                    liste_futurRdv,
                    loading:false
                })
            })
            .catch(error => {
                this.setState({
                    loading:false
                })
                if (error.response.data.annulation !== undefined)
                    alert("Vous ne pouvez annuler un rendez-vous confirmé par votre orthophoniste moins de 48h avant.\nVeuillez contacter directement votre orthophoniste.")
            })
    }

    /**
     * Charge la liste des horaires disponbile pour un jour donnée
     * @param {Date} date:  jour sur lequel l'utilisateur à cliqué
     */
    load_listeHoraire = date => {
        axiosAuth.get(`/calendrier/heureDisponible/${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}/`)
            .then(response => {
                this.setState({
                    liste_horaire: response.data.heure,
                    date: date,
                    etapeActive: this.state.etapeActive + 1
                })
            })
            .catch(error => {
                console.log(error.response)
            })
    }

    /**
     * Liste des rendez-vous que le patient a déjà avec son orthophoniste dans les jours qui 
     * viennent
     */
    load_listeFutureRdv (){
        axiosAuth.get("/calendrier/rendez_vous/")
            .then(response => {
                this.setState({
                    liste_futurRdv: response.data
                })
            })
            .catch(error => {
                console.log(error)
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
     * Désactive la possiblité de prendre rendez-vous le dimanche dans l'agenda
     */
    disableDays = ({activeStartDate, date, view }) =>{
        return (
            this.state.dayOff.includes(date.getDay())
        )
    }

    

    /**
     * Créer les data a envoyé au serveur pour la création de rendez-vous et affiche le modal
     * de validation 
     * @param {Date} horaire 
     */
    handleClickHeure  (horaire) {
        const date = this.state.date
        horaire = moment(`${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${horaire}`).toDate()
        const data_create_rdv = {debut: horaire}
        this.setState({
            data_create_rdv,
            etapeActive: this.state.etapeActive +1
        })
    }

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

    getEtapteContent = (etape)  => {
        const {classes} = this.props
        if (etape === 0){
            return <this.Etape_select_date/>
        }
        else if (etape === 1){
            return <this.Etape_select_heure/>
        }
        else if (etape === 2){
            return <this.Etape_validation/>
        }
        else if (etape === 3){
            return (
                <Typography className={classes.center}>
                Rendez-vous prit avec succès.
                Un email vous sera envoyé quand votre orthophoniste aura confirmé votre rendez-vous 
                </Typography>
            )
        }
      }

    handleSuivant = () => {
        let {etapeActive} = this.state
        etapeActive += 1
        this.setState({
            etapeActive,
        })
    }
    
    handleRetour = () => {
        let {etapeActive} = this.state
        etapeActive -= 1
        this.setState({
            etapeActive
        })
      }

    getEtapte = () => {
        return ["Sélectionnez une date", "Sélectionnez une heure","Validation"]
    }

    /**
     * Permet de switch de message dans le modal:
     * validation: Demande validation de prise de rendez-vous au patient
     * confirmation: Confirme au patient que le rendez-vous a été pris
     * @param {str} message: permet de switcher entre les deux messages
     */
    switchMessageModal = ({message}) =>(
        <>{
             { 
                confirmation: <this.confirmationMessage/>,
                validation:  <this.validationMessage/>
              } [message]
        }</>
    )

    /**
     * Message de confirmation que le rendez-vous a bien été pris
     */
    confirmationMessage = () => (
        <>
        <Modal.Body>
            Demande de rendez-vous effectuée avec succès
           <p>Vous recevrez prochainement un email de confirmation</p> 
        </Modal.Body>
        <Modal.Footer>
        <Button variant="contained" onClick={this.handleClose}>
            Fermer
        </Button>
        </Modal.Footer>
        </>
    )

    /**
     * Demande au patient si il est vraiment sûr de prendre rendez-vous à une date donnée
     */
    validationMessage = () => {
        let heure = this.state.data_create_rdv.debut
        heure = moment(heure).format("DD MMMM à HH:mm")
        return (
            <>
        <Modal.Body>
            Voulez-vous prendre rendez-vous avec votre orthophoniste le {heure} ?
            <p> (Un email vous sera envoyé quand votre orthophoniste aura confirmé votre rendez-vous )</p>
        </Modal.Body>

        <Modal.Footer>
         {this.state.loading ?  
            <Button variant="contained" disabled>
                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true"  />
                    Validation...
            </Button>
            :
          <Button variant="contained" onClick={this.Create_Rendez_vous}>
              Valider
          </Button>
            }
          <Button variant="contained" onClick={this.handleClose}>
              Annuler
          </Button>
        </Modal.Footer>
        </>
        )
    }

    /**
     * Modal affiché lorsque le patient clique sur une heure
     */
    modalValidationRdv = () => (
        <Modal show={this.state.showModalValidation} onHide={this.handleClose} size="lg"
                aria-labelledby="contained-modal-title-vcenter"
                centered >
        <Modal.Header closeButton>
          <Modal.Title id="contained-modal-title-vcenter">Prise de rendez-vous</Modal.Title>
        </Modal.Header>
            <this.switchMessageModal message={this.state.messageModal}/>
      </Modal>
    )

    listeRdvEnCour = () => {
        const {liste_futurRdv} = this.state
        return (
        <Table striped bordered hover size="sm">
            <thead>
                <tr>
                    <th>Rendez-vous</th>
                    <th>Statut</th>
                </tr>
            </thead>
            <tbody>
                {liste_futurRdv.map(rdv => (
                <tr key={rdv.id}>
                    <td>
                        {moment(rdv.debut).format("DD MMMM à HH:mm")} 
                    </td>
                    <td>
                        {rdv.confirme ?
                            <div className="text-success"> Confirmé</div> 
                            : <div className="text-warning"> Non confirmé</div> 
                        }
                    </td>
                    <td>
                    {(this.state.rdv_id_annule == rdv.id && this.state.loading)?
                        <Button color="secondary" variant="contained" disabled>
                            <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true"  />
                                Annulation...
                        </Button>
                        :
                        <Button color="secondary" value={rdv.id} variant="contained"  onClick={this.Annule_Rendez_vous.bind(this,rdv.id)}>
                            Annuler
                        </Button>
                        }
                    </td>
                </tr>
                ))}
            </tbody>
        </Table>
        )
    }

    handleClose = () => this.setState({showModalValidation:false});

    componentDidMount(){
        this.load_listeFutureRdv()
        this.load_jourOuvert()
    }

  render()
  {
    const {classes} = this.props
    const {etapeActive} = this.state
    const etapes = this.getEtapte()
    return ( <>
            <this.modalValidationRdv/>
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

import React, { Component } from 'react';
import {Container,Col,Row,ListGroup, Modal,Button} from 'react-bootstrap';
import Calendar from 'react-calendar'
import moment from 'moment'
import axiosAuth from "../Axios"
import "./Calendrier.css"



class Calendrier extends Component 
{
    constructor(){
        super()
        this.state = {
            showHoraire:false,
            date: new Date,
            horaires: [],
            data : {},
            showModalValidation: false,
            messageModal : "validation",
            dayOff : 0,
        }
    }

    Create_Rendez_vous = () => {
        axiosAuth.post("/calendrier/rendez_vous/",this.state.data)
            .then(response => {
                console.log(response.data)
                this.setState({messageModal:"confirmation"})
            })
            .catch(error => {
                console.log(error.response)
                alert("Impossible de prendre ce rendez-vous")
            })
        this.setState({
            showHoraire: false,
            data: []
        })
    }

    handleClickHeure  (horaire) {
        const date = this.state.date
        horaire = moment(`${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${horaire}`).toDate()
        const data = {debut: horaire}
        this.setState({
            showModalValidation: true,
            messageModal: "validation",
            data
        })
    }

    load_listeHoraire = date => {
        axiosAuth.get(`/calendrier/heureDisponible/${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}/`)
            .then(response => {
                this.setState({
                    showHoraire: true,
                    horaires: response.data.heure,
                    date: date
                })
            })
    }

    disableWeekend = ({activeStartDate, date, view }) =>(
        date.getDay() === 6 || date.getDay() === 0
    )


    switchMessageModal = ({message}) =>(
        <>{
             { 
                confirmation: <this.confirmationMessage/>,
                validation:  <this.validationMessage/>
              } [message]
        }</>
    )

    confirmationMessage = () => (
        <>
        <Modal.Body>
            Demande de rendez-vous effectué avec succès
           <p>Vous recevrez prochainement un email de confirmation</p> 
        </Modal.Body>
        <Modal.Footer>
        <Button variant="secondary" onClick={this.handleClose}>
            Fermer
        </Button>
        </Modal.Footer>
        </>
    )

    validationMessage = () => {
        let heure = this.state.data.debut
        heure = moment(heure).format("DD MMMM à HH:mm")
        return (
            <>
        <Modal.Body>
            Voulez-vous prendre rendez-vous avec votre orthophoniste le {heure} ?
            <p> (Un email vous sera envoyé quand votre orthophoniste aura confirmé votre rendez-vous)</p>
        </Modal.Body>

        <Modal.Footer>
         <div className="text-muted">   Notez: Votre rendez-vous peut être repoussé ou avancé d'un quart d'heure </div>
          <Button variant="primary" onClick={this.Create_Rendez_vous}>
              Valider
          </Button>
          <Button variant="secondary" onClick={this.handleClose}>
              Annuler
          </Button>
        </Modal.Footer>
        </>
        )
    }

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

    handleClose = () => this.setState({showModalValidation:false});

  render()
  {
    const {showHoraire} = this.state
    const {horaires} = this.state
    return ( <>
            <this.modalValidationRdv/>
            <Container>
                <Row className="justify-content-md-center">
                    <Col md="4">
                        <Calendar
                            onClickDay = {this.load_listeHoraire}
                            minDetail = "month"
                            tileDisabled = {this.disableWeekend}
                            minDate = {new Date}
                            maxDate = {new Date(Date.now() + 18140e5)}
                        />
                    </Col>
                    <Col md="4">
                    {showHoraire ? 
                        <div>
                            Horaire disponible: 
                            <ListGroup >
                                {horaires.map(horaire => (
                                    <ListGroup.Item key={horaire} action onClick={this.handleClickHeure.bind(this,horaire)}> {moment(horaire,"HH:mm:ss").format("HH:mm")} </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </div>
                    : ""}
                    </Col>
                </Row>
            </Container>
        </>
    );
  }
}

export default Calendrier;

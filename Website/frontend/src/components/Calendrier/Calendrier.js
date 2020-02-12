import React, { Component } from 'react';
import {Container,Col,Row,ListGroup } from 'react-bootstrap';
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
            horaires: [] 
        }
    }

    handleClickHeure  (horaire) {
        const date = this.state.date
        horaire = moment(`${date.getFullYear()}-${date.getMonth()}-${date.getDate()} ${horaire}`).toDate()
        console.log(horaire)
//        axiosAuth.post("/calendrier/rendez_vous/",{debut: horaire})
//            .then(response => {
//                console.log(response.data)
//            })
//            .catch(error => {
//                console.log(error.response)
//            })
    }

    handleClickJour = date => {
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

  render()
  {
    const {showHoraire} = this.state
    const {horaires} = this.state
    return ( <>
            <Container>
                <Row className="justify-content-md-center">
                    <Col md="4">
                        <Calendar
                            onClickDay = {this.handleClickJour}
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

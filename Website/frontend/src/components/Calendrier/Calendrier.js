import React, { Component } from 'react';
import {Container,Col,Row,Button,Form } from 'react-bootstrap';
import Calendar from 'react-calendar'
import moment from 'moment'



class Calendrier extends Component 
{
    constructor(){
        super()
        this.state = {
            showHoraire:false,
            date: new Date
        }
    }

    handleClickDate = date => {
        this.setState({
            showHoraire: true
        })
    }

    disableWeekend = ({activeStartDate, date, view }) =>(
        date.getDay() === 6 || date.getDay() === 0
    )

  render()
  {
    const {showHoraire} = this.state
    return ( <>
            <Container>
                <Row className="justify-content-md-center">
                    <Col md="4">
                        <Calendar
                            onClickDay = {this.handleClickDate}
                            minDetail = "month"
                            tileDisabled = {this.disableWeekend}
                            minDate = {new Date}
                            maxDate = {new Date(Date.now() + 18140e5)}
                            value = {this.state.date}
                        />
                    </Col>
                    <Col md="4">
                    {showHoraire ? 
                        <div>
                            Horaire disponible:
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

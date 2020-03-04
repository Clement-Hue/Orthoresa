import React, { Component } from 'react';
import axiosAuth from "../../Axios"
import {Modal } from 'react-bootstrap';
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid';
import frLocale from '@fullcalendar/core/locales/fr';
import './fullcalendar.scss' // webpack must be configured to do this
import interactionPlugin from '@fullcalendar/interaction';
import {ModifyAbs_Modal,InfoRdvModal,Agenda_AddModal} from '.'



class Fullcalendar extends Component 
{
    constructor(){
        super()
        this.state = {
            hiddenDays: [0],
            liste_events: [],
            businessHours: [],
            nb_semaineOuverte_rdv:3,
            show_AddModal: false,
            selected_cell: {}
        }
    }

    /**
     * Charge les rendez-vous et les absences dès le chargement du componenet
     */
    load_events() {
        Promise.all([
            axiosAuth.get('/ortho/absence/'),
            axiosAuth.get('/ortho/rendez_vous/'),
        ]).then(data => {
            var abs = data[0], rdv = data[1]
            // --------------------------
            // absence request
            if (!Array.isArray(abs.data))
            abs.data = Array(abs.data);

            let liste_events = [...this.state.liste_events]
            abs.data.forEach(abs_data => {
                const absence = this.create_absenceObject(abs_data)
                liste_events.push(absence);
            })
            // --------------------------
            // rendez-vous request
            if (!Array.isArray(rdv.data))
            rdv.data = Array(rdv.data);

            rdv.data.forEach(rdv_data => {
                const rdv = this.create_rdvObject(rdv_data)
                liste_events.push(rdv);
            })
            // --------------------------
            this.setState({
                liste_events : liste_events,
                nb_semaineOuverte_rdv: data.nb_semaineOuverte_rdv
            }) 
        }).catch(error => {
            console.log(error)
        })
    }

    /**
     * Charge du serveur les horaire des jours de travail
     */
    load_jourOff(){
        let businessHours = []
        axiosAuth.get("/ortho/parametre/")
            .then(response => {
                const {data} = response;
                ['lundi','mardi','mercredi','jeudi','vendredi','samedi'].forEach((jour,index) => {
                    if (data[jour].jourOnOff === false)
                        return
                    businessHours.push(
                        {
                            daysOfWeek: [index+1],
                            startTime: data[jour].debut_jour,
                            endTime: data[jour].debutPause_midi
                        },
                        {
                            daysOfWeek: [index+1],
                            startTime: data[jour].finPause_midi,
                            endTime: data[jour].fin_jour
                        }
                    )
                });
                this.setState({
                    businessHours
                })
            })
            .catch(error => {
                console.log(error.response)
            })
    }

    create_absenceObject (data) {
        return {
            start: data.debut,
            end: data.fin,
            title: data.raison,
            backgroundColor: "#FFA500"
        }
    }

    create_rdvObject(data){
        return  {
            start: data.debut,
            end: data.fin,
            title: `${data.patient.prenom} ${data.patient.nom}`,
            backgroundColor: data.confirme ? "#6495ED" :"#32CD32"
        }
    }
    /**
     * a delete
     */
    ajout_event = (new_event_data,type) => {
        let new_event = {}
        switch(type){
            case 'rdv':
                new_event = this.create_rdvObject(new_event_data)
                break;
            case "abs":
                new_event = this.create_absenceObject(new_event_data)
                break;
        }
        this.setState({
            liste_events: [...this.state.liste_events,new_event]
        })
      }


    handleEventClick = (event) => {
        console.log(event)
    }


    handleDateSelect = (info) => {
        this.setState({
            show_AddModal:true,
            selected_cell: {...info}
        })
    }

    /* Control l'affichage du modal d'ajout */
    closeAddModal = () => {this.setState({show_AddModal:false })}
    openAddModal = () => {this.setState({show_AddModal:true})}


    componentDidMount(){
        this.load_events()
        this.load_jourOff()
    }

  render()
  {
    return (
        <>
        <FullCalendar
            selectable={true}
            selectMirror={true} 
            selectOverlap= {true}
            select={this.handleDateSelect} 
            hiddenDays={this.state.hiddenDays}
            minTime="07:00:00"
            maxTime="20:00:00"
            slotDuration="00:15:00"
            businessHours = {this.state.businessHours} 
            nowIndicator={true}
            locales={[frLocale]}
            editable={true}
            eventOverlap={false}
            eventClick = {this.handleEventClick}
            defaultView="timeGridWeek" 
            plugins={[ interactionPlugin,timeGridPlugin ]} 
            events={this.state.liste_events}
            />

        <Modal show={this.state.show_AddModal} onHide={this.closeAddModal}>

            <Agenda_AddModal
              new_event={this.ajout_event}
              selected_cell={this.state.selected_cell}
              closeModal={this.closeAddModal}
              />

        </Modal>
        </>
    );
  }
}

export default Fullcalendar;
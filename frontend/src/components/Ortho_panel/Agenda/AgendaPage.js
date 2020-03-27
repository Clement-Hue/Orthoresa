import React, {Component} from 'react';
import axiosAuth from "Components/Axios";
import {connect} from "react-redux"
import {Dialog} from "@material-ui/core";
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import dayGridPlugin from '@fullcalendar/daygrid';
import frLocale from '@fullcalendar/core/locales/fr';
import './fullcalendar.scss' // webpack must be configured to do this
import interactionPlugin from '@fullcalendar/interaction';
import {AgendaAddModal, InfoRdvModal, ModifyAbsModal} from '.'
import * as actions_alerte from "Components/store/actions/alerte"


const colorRdvConfirme = "#6495ED";
const colorRdvNonConfirme = "#0da71e";
const colorAbsence = "#FFA500";

class AgendaPage extends Component {
    calendar = React.createRef();

    constructor() {
        super();
        this.state = {
            hiddenDays: [0],
            liste_events: [],
            businessHours: [],
            show_AddModal: false,
            show_AbsEditModal: false,
            show_RdvEditModal: false,
            rdv_data:{},
            abs_data: {},
            abs_id: 0,
            selected_cell: {},
        }
    }

    /**
     * Fetch les rendez-vous du serveur
     * @param info: permet de récupérer la range de date
     * @param successCallback: récupére une liste d'event
     */
    load_rdv = (info, successCallback) => {
        axiosAuth.get(`/ortho/rendez_vous/${info.startStr}/${info.endStr}/`)
            .then(response => {
                const rdv_data = response.data;
                let liste_rdv = [];
                rdv_data.forEach(data => {
                    const rdv = this.create_rdvObject(data);
                    liste_rdv.push(rdv);
                });
                successCallback(liste_rdv)
            })
            .catch(error => {
                alert("Impossible de charger les rendez-vous")
            })

    };


    /**
     * Fetch les absences du serveur
     * @param info: permet de récupérer la range de date
     * @param successCallback: récupére une liste d'event
     */
    load_absence = (info, successCallback) => {
        axiosAuth.get(`/ortho/absence/${info.startStr}/${info.endStr}/`)
            .then(response => {
                const abs_data = response.data;
                let liste_abs = [];
                abs_data.forEach(data => {
                    const rdv = this.create_absenceObject(data);
                    liste_abs.push(rdv);
                });
                successCallback(liste_abs)
            })
            .catch(error => {
                alert("Impossible de charger les rendez-vous")
            })

    };


    /**
     * Charge du serveur les horaire des jours de travail
     */
    load_businessHours() {
        let businessHours = [];
        axiosAuth.get("/ortho/parametre/")
            .then(response => {
                const {data} = response;
                ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'].forEach((jour, index) => {
                    if (data[jour].jourOnOff === false)
                        return;
                    businessHours.push(
                        {
                            daysOfWeek: [index + 1],
                            startTime: data[jour].debut_jour,
                            endTime: data[jour].debutPause_midi
                        },
                        {
                            daysOfWeek: [index + 1],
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
                alert("Une erreur s'est produite")
            })
    }

    /**
     * Met à jour l'absence dans la Base de donnée
     * @param  {obj} data: data à envoyer à la Base de donnée
     * @param {int} id: id de l'absence
     */
    Modify_absence(data, id) {
        axiosAuth.put(`/ortho/absence/${id}/update/`, data)
            .then(response => {
                let update_abs = response.data;
                this.update_event(update_abs, "abs");
            }).catch(error => {
            alert("Une erreur s'est produite")
        });
    }

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     * @param  {int} id: id du rendez-vous
     */
    Modify_Rendez_vous(data, id) {
        axiosAuth.put(`/ortho/rendez_vous/${id}/update/`, data)
            .then(response => {
                let update_rdv = response.data;
                this.update_event(update_rdv, 'rdv');
            }).catch(error => {
            alert("Une erreur s'est produite")
        });
    }

    /**
     *  Créer un event object pour fullcalendar à partir des donnée fetch
     * @param {object} data : data d'une absence fetch au serveur
     */
    create_absenceObject(data) {
        return {
            id: `${data.id}-abs`,
            start: data.debut,
            end: data.fin,
            title: data.raison,
            backgroundColor: colorAbsence,
            extendedProps: {
                type: 'abs'
            },
        }
    }

    /**
     *  Créer un event object pour fullcalendar à partir des donnée fetch
     * @param {object} data : data d'un rendez-vous fetch au serveur
     */
    create_rdvObject(data) {
        return {
            id: `${data.id}-rdv`,
            start: data.debut,
            end: data.fin,
            title: `${data.patient.prenom} ${data.patient.nom}`,
            backgroundColor: data.confirme ? colorRdvConfirme : colorRdvNonConfirme,
            extendedProps: {
                type: 'rdv',
                confirme: data.confirme,
                commentaire: data.commentaire
            },
        }
    }

    /**
     * Ajoute un événement quand celui-ci vient juste d'être créé ou modifié sur le serveur
     * @param {object} new_event_data: info du nouvel événement
     * @param {str} type: type d'événement (absence ou rendez-vous)
     */
    ajout_event = (new_event_data, type) => {
        const calendar = this.calendar.current.getApi();
        let new_event = {};
        if (type === "rdv") {
            new_event = this.create_rdvObject(new_event_data);
        } else if (type === "abs") {
            new_event = this.create_absenceObject(new_event_data);
        }
        calendar.addEvent(new_event)
    };

    /**
     * Met à jour l'affichage d'un event quand celui-ci a été modifié sur le serveur
     * @param event_data: data de l'event modifié
     * @param type: "abs" ou "rdv"
     */
    update_event = (event_data, type) => {
        const calendar = this.calendar.current.getApi();
        const event = calendar.getEventById(`${event_data.id}-${type}`);
        event.setDates(event_data.debut, event_data.fin);
        if (type === "rdv") {
            event.setExtendedProp("confirme", event_data.confirme);
            event.setExtendedProp("commentaire", event_data.commentaire);
            event.setProp("backgroundColor", event_data.confirme ? colorRdvConfirme : colorRdvNonConfirme)
        } else if (type === "abs") {
            event.setProp("title", event_data.raison)
        }
    };

    /**
     * Supprime un event de l'affichage quand celui-ci a été supprimé sur le serveur
     */
    delete_event = (event_id, type) => {
        const calendar = this.calendar.current.getApi();
        const event = calendar.getEventById(`${event_id}-${type}`);
        event.remove()
    };

    /**
     * Met à jour l'event lorsque l'utilisateur le déplace sur le calendrier
     */
    handleEventDropResize = (eventDropInfo) => {
        const {event} = eventDropInfo;
        const id = event.id.split("-")[0];
        const type = event.extendedProps.type;
        let data = {};
        if (type === "abs") {
            data = {
                debut: event.start,
                fin: event.end,
                raison: event.title
            };
            this.Modify_absence(data, id);
        } else if (type === "rdv") {
            data = {
                debut: event.start,
                fin: event.end,
                commentaire: event.extendedProps.commentaire,
                confirme: event.extendedProps.confirme
            };
            this.Modify_Rendez_vous(data, id);
        }
    };

    /**
     * Ouvre le modal d'absence ou de rendez-vous lors d'un clic sur un événement
     */
    handleEventClick = (info) => {
        const {type} = info.event.extendedProps;
        let id = info.event.id;
        id = id.split("-")[0];
        if (type === "abs") {
            this.setState({abs_id: id, abs_data: info.event});
            this.open_AbsEditModal();
        } else if (type === "rdv") {
            this.setState({rdv_data: info.event});
            this.open_RdvEditModal();
        }
    };

    /**
     * Récupére les dates selectionné dans le calendrier et ouvre le modal d'ajout
     */
    handleDateSelect = (info) => {
        this.setState({
            show_AddModal: true,
            selected_cell: {...info}
        })
    };

    /* Control l'affichage du modal d'ajout */
    closeAddModal = () => {
        this.setState({show_AddModal: false})
    };


    /* Control l'affichage du modal d'edition d'un rdv */
    close_RdvEditdModal = () => {
        this.setState({show_RdvEditModal: false})
    };

    open_RdvEditModal = () => {
        this.setState({show_RdvEditModal: true})
    };

    /* Control l'affichage du modal d'edition d'une absence */
    close_AbsEditdModal = () => {
        this.setState({show_AbsEditModal: false})
    };

    open_AbsEditModal = () => {
        this.setState({show_AbsEditModal: true})
    };

    /**
     * Fetch les nouveaux rendez-vous éventuel
     */
    refresh_agenda = () => {
        const calendar = this.calendar.current.getApi();
        calendar.getEventSourceById("rdv").refetch();
    };

    /**
     * Met à jour l'agenda lorsqu'il reçoit le signal et éteind le signal
     */
    componentDidUpdate(prevProps, prevState, snapshot) {
        if (this.props.refresh_agenda === true) {
            this.refresh_agenda();
            this.props.agenda_refreshed()
        }
        if (prevProps.socket === null){
            console.log("update")
        }
    }

    /**
     * Load les business hours et indique la page a été refresh
     */
    componentDidMount() {
        this.load_businessHours();
        this.props.agenda_refreshed()
        if (this.props.socket !== null){
            console.log("mount")
        }
    }

    render() {
        const {businessHours} = this.state;
        console.log(this.props.socket)
        return (
            <>
                {businessHours.length && <FullCalendar
                    ref={this.calendar}
                    header={{
                        left: 'prev,next today  ',
                        center: 'title',
                        right: ' dayGridMonth, timeGridWeek, timeGridDay, listWeek'
                    }}
                    navLinks={true}
                    selectable={true}
                    selectMirror={true}
                    selectOverlap={true}
                    weekNumbers={true}
                    hiddenDays={this.state.hiddenDays}
                    minTime="07:00:00"
                    maxTime="20:00:00"
                    slotDuration="00:15:00"
                    businessHours={this.state.businessHours}
                    nowIndicator={true}
                    locales={[frLocale]}
                    editable={true}
                    eventOverlap={false}
                    select={this.handleDateSelect}
                    eventClick={this.handleEventClick}
                    eventDrop={this.handleEventDropResize}
                    eventResize={this.handleEventDropResize}
                    defaultView="timeGridWeek"
                    fixedWeekCount={false}
                    plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin]}
                    eventSources={[
                        {id: "rdv", events: this.load_rdv,}, {id: "abs", events: this.load_absence}
                    ]}
                />}


                <Dialog
                    open={this.state.show_AddModal}
                    fullWidth maxWidth="xs"
                    onClose={this.closeAddModal}
                    aria-labelledby="form-add-event"
                >
                    <AgendaAddModal
                        new_event={this.ajout_event}
                        selected_cell={this.state.selected_cell}
                        closeModal={this.closeAddModal}
                    />

                </Dialog>

                <Dialog
                    open={this.state.show_RdvEditModal}
                    fullWidth maxWidth="xs"
                    onClose={this.close_RdvEditdModal}
                    aria-labelledby="form-rdv"
                >

                    <InfoRdvModal
                        update_event={this.update_event}
                        delete_event={this.delete_event}
                        closeModal={this.close_RdvEditdModal}
                        rdv_data={this.state.rdv_data}
                    />

                </Dialog>

                <Dialog
                    open={this.state.show_AbsEditModal}
                    fullWidth maxWidth="xs"
                    onClose={this.close_AbsEditdModal}
                    aria-labelledby="form-abs"
                >

                    <ModifyAbsModal
                        update_event={this.update_event}
                        delete_event={this.delete_event}
                        closeModal={this.close_AbsEditdModal}
                        abs_id={this.state.abs_id}
                        abs_data={this.state.abs_data}
                    />

                </Dialog>
            </>
        )

    }
}


const mapStateToProps = state => {
    return {
        refresh_agenda: state.alerteReducer.refresh_agenda,
        socket: state.authReducer.socket
    }
};

const mapDispatchToProps = dispatch => {
    return {
        agenda_refreshed: () => dispatch(actions_alerte.agenda_refreshed()),
    }
};


export default connect(mapStateToProps, mapDispatchToProps)(AgendaPage);
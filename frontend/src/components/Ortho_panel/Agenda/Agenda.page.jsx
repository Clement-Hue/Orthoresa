import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Dialog } from '@material-ui/core';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import dayGridPlugin from '@fullcalendar/daygrid';
import frLocale from '@fullcalendar/core/locales/fr';
import './fullcalendar.scss'; // webpack must be configured to do this
import interactionPlugin from '@fullcalendar/interaction';
import axiosAuth from '#components/Axios';
import { AgendaAddModal } from './AddModal';
import { InfoRdvModal, ModifAbsModal } from './EditModal';

const colorRdvConfirme = '#7fdae6';
const colorRdvNonConfirme = '#2737d6';
const colorAbsence = '#9df0c7';

class AgendaPage extends Component {
    /**
     *  Créer un event object pour fullcalendar à partir des donnée fetch
     * @param {object} data : data d'une absence fetch au serveur
     */
    static createAbsObject(data) {
        return {
            id: `${data.id}-abs`,
            start: data.debut,
            end: data.fin,
            title: data.raison,
            backgroundColor: colorAbsence,
            extendedProps: {
                type: 'abs',
            },
        };
    }

    /**
     *  Créer un event object pour fullcalendar à partir des donnée fetch
     * @param {object} data : data d'un rendez-vous fetch au serveur
     */
    static createRdvObject(data) {
        return {
            id: `${data.id}-rdv`,
            start: data.debut,
            end: data.fin,
            title: `${data.patient.prenom} ${data.patient.nom}`,
            backgroundColor: data.confirme ? colorRdvConfirme : colorRdvNonConfirme,
            extendedProps: {
                type: 'rdv',
                confirme: data.confirme,
                commentaire: data.commentaire,
                pris_par: data.pris_par,
            },
        };
    }

    calendar = React.createRef();

    constructor() {
        super();
        this.state = {
            hiddenDays: [0],
            businessHours: [],
            showAddModal: false,
            showAbsEditModal: false,
            showRdvEditModal: false,
            rdvData: {},
            absData: {},
            absId: 0,
            selectedCell: {},
        };
    }

    /**
     * Load les business hours
     */
    componentDidMount() {
        this.getBusinessHours();
    }

    /**
     * Récupére les changements de messages du socket
     */
    componentDidUpdate(prevProps) {
        const { socketMessage } = this.props;
        if (prevProps.socketMessage !== socketMessage) {
            this.socketListener(socketMessage);
        }
    }


    getEventHandler(event) {
        if (event === 'RDV_CANCELED') {
            return this.deleteEvent;
        }
        if (event === 'RDV_CREATED') {
            return this.addEvent;
        } throw Error('Invalide event');
    }


    /**
     * Fetch les absences du serveur
     * @param info: permet de récupérer la range de date
     * @param successCallback: récupére une liste d'event
     */
    getAbsences = (info, successCallback) => {
        axiosAuth.get(`/ortho/absence/${info.startStr}/${info.endStr}/`)
            .then((response) => {
                const absDatas = response.data;
                const listAbs = [];
                absDatas.forEach((data) => {
                    const rdv = this.create_absenceObject(data);
                    listAbs.push(rdv);
                });
                successCallback(listAbs);
            })
            .catch(() => {
                alert('Impossible de charger les rendez-vous');
            });
    };


    /**
     * Charge du serveur les horaire des jours de travail
     */
    getBusinessHours() {
        const businessHours = [];
        axiosAuth.get('/ortho/parametre/')
            .then((response) => {
                const { data } = response;
                ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'].forEach((jour, index) => {
                    if (data[jour].jourOnOff === false) return;
                    businessHours.push(
                        {
                            daysOfWeek: [index + 1],
                            startTime: data[jour].debut_jour,
                            endTime: data[jour].debutPause_midi,
                        },
                        {
                            daysOfWeek: [index + 1],
                            startTime: data[jour].finPause_midi,
                            endTime: data[jour].fin_jour,
                        },
                    );
                });
                this.setState({
                    businessHours,
                });
            })
            .catch(() => {
                alert("Une erreur s'est produite");
            });
    }


    /**
     * Fetch les rendez-vous du serveur
     * @param info: permet de récupérer la range de date
     * @param successCallback: récupére une liste d'event
     */
    getRdvs = (info, successCallback) => {
        axiosAuth.get(`/ortho/rendez_vous/${info.startStr}/${info.endStr}/`)
            .then((response) => {
                const rdvDatas = response.data;
                const listRdv = [];
                rdvDatas.forEach((data) => {
                    const rdv = this.createRdvObject(data);
                    listRdv.push(rdv);
                });
                successCallback(listRdv);
            })
            .catch(() => {
                alert('Impossible de charger les rendez-vous');
            });
    };


    /**
     * Ajoute un événement quand celui-ci vient juste d'être créé ou modifié sur le serveur
     * @param {object} newEventData: info du nouvel événement
     * @param {str} type: type d'événement (absence "abs" ou rendez-vous "rdv")
     */
    addEvent = (newEventData, type) => {
        const calendar = this.calendar.current.getApi();
        let newEvent = {};
        if (type === 'rdv') {
            newEvent = this.createRdvObject(newEventData);
        } else if (type === 'abs') {
            newEvent = this.create_absenceObject(newEventData);
        }
        calendar.addEvent(newEvent, type);
    };

    /**
     * Met à jour l'affichage d'un event quand celui-ci a été modifié sur le serveur
     * @param eventData: data de l'event modifié
     * @param type: "abs" ou "rdv"
     */
    updateEvent = (eventData, type) => {
        const calendar = this.calendar.current.getApi();
        const event = calendar.getEventById(`${eventData.id}-${type}`);
        event.setDates(eventData.debut, eventData.fin);
        if (type === 'rdv') {
            event.setExtendedProp('confirme', eventData.confirme);
            event.setExtendedProp('commentaire', eventData.commentaire);
            event.setProp('backgroundColor', eventData.confirme ? colorRdvConfirme : colorRdvNonConfirme);
        } else if (type === 'abs') {
            event.setProp('title', eventData.raison);
        }
    };

    /**
     * Supprime un event de l'affichage quand celui-ci a été supprimé sur le serveur
     */
    deleteEvent = ({ id }, type) => {
        const calendar = this.calendar.current.getApi();
        const event = calendar.getEventById(`${id}-${type}`);
        if (event !== null) {
            event.remove();
        }
    };

    /**
     * Met à jour l'event lorsque l'utilisateur le déplace sur le calendrier
     */
    handleEventDropResize = (eventDropInfo) => {
        const { event } = eventDropInfo;
        const id = event.id.split('-')[0];
        const { type } = event.extendedProps;
        let data = {};
        if (type === 'abs') {
            data = {
                debut: event.start,
                fin: event.end,
                raison: event.title,
            };
            this.modifAbs(data, id);
        } else if (type === 'rdv') {
            data = {
                debut: event.start,
                fin: event.end,
                commentaire: event.extendedProps.commentaire,
                confirme: event.extendedProps.confirme,
            };
            this.modifRdv(data, id);
        }
    };

    /**
     * Ouvre le modal d'absence ou de rendez-vous lors d'un clic sur un événement
     */
    handleEventClick = (info) => {
        const { type } = info.event.extendedProps;
        let { id } = info.event;
        [id] = id.split('-');
        if (type === 'abs') {
            this.setState({ absId: id, absData: info.event });
            this.openAbsEditModal();
        } else if (type === 'rdv') {
            this.setState({ rdvData: info.event });
            this.openRdvEditModal();
        }
    };

    /**
     * Récupére les dates selectionné dans le calendrier et ouvre le modal d'ajout
     */
    handleDateSelect = (info) => {
        this.setState({
            showAddModal: true,
            selectedCell: { ...info },
        });
    };

    /* Control l'affichage du modal d'ajout */
    closeAddModal = () => {
        this.setState({ showAddModal: false });
    };


    /* Control l'affichage du modal d'edition d'un rdv */
    closeRdvEditdModal = () => {
        this.setState({ showRdvEditModal: false });
    };

    openRdvEditModal = () => {
        this.setState({ showRdvEditModal: true });
    };

    /* Control l'affichage du modal d'edition d'une absence */
    closeAbsEditdModal = () => {
        this.setState({ showAbsEditModal: false });
    };

    openAbsEditModal = () => {
        this.setState({ showAbsEditModal: true });
    };

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     * @param  {int} id: id du rendez-vous
     */
    modifRdv(data, id) {
        axiosAuth.put(`/ortho/rendez_vous/${id}/update/`, data)
            .then((response) => {
                const updatedRdv = response.data;
                this.updateEvent(updatedRdv, 'rdv');
            }).catch(() => {
                alert("Une erreur s'est produite");
            });
    }

    /**
     * Met à jour l'absence dans la Base de donnée
     * @param  {obj} data: data à envoyer à la Base de donnée
     * @param {int} id: id de l'absence
     */
    modifAbs(data, id) {
        axiosAuth.put(`/ortho/absence/${id}/update/`, data)
            .then((response) => {
                const updatedAbs = response.data;
                this.updateEvent(updatedAbs, 'abs');
            }).catch(() => {
                alert("Une erreur s'est produite");
            });
    }

    /**
     * Met à jour l'agenda en tant réel via les messages du socket
     * @param {object} socketMessage
     */
    socketListener(socketMessage) {
        const { event } = socketMessage;
        const handler = this.getEventHandler(event);
        return handler(socketMessage, 'rdv');
    }


    render() {
        const {
            businessHours, absId, absData, selectedCell, showAddModal, hiddenDays,
            rdvData, showRdvEditModal, showAbsEditModal,
        } = this.state;
        return (
            <>
                {businessHours.length && (
                    <FullCalendar
                        ref={this.calendar}
                        header={{
                            left: 'prev,next today  ',
                            center: 'title',
                            right: ' dayGridMonth, timeGridWeek, timeGridDay, listWeek',
                        }}
                        navLinks
                        selectable
                        selectMirror
                        selectOverlap
                        weekNumbers
                        hiddenDays={hiddenDays}
                        minTime="07:00:00"
                        maxTime="20:00:00"
                        slotDuration="00:15:00"
                        businessHours={businessHours}
                        nowIndicator
                        locales={[frLocale]}
                        editable
                        eventOverlap={false}
                        select={this.handleDateSelect}
                        eventClick={this.handleEventClick}
                        eventDrop={this.handleEventDropResize}
                        eventResize={this.handleEventDropResize}
                        defaultView="timeGridWeek"
                        fixedWeekCount={false}
                        plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin]}
                        eventSources={[
                            { id: 'rdv', events: this.getRdvs }, { id: 'abs', events: this.getAbsences },
                        ]}
                    />
                )}


                <Dialog
                    open={showAddModal}
                    fullWidth
                    maxWidth="xs"
                    onClose={this.closeAddModal}
                    aria-labelledby="form-add-event"
                >
                    <AgendaAddModal
                        new_event={this.addEvent}
                        selectedCell={selectedCell}
                        closeModal={this.closeAddModal}
                    />

                </Dialog>

                <Dialog
                    open={showRdvEditModal}
                    fullWidth
                    maxWidth="xs"
                    onClose={this.closeRdvEditdModal}
                    aria-labelledby="form-rdv"
                >

                    <InfoRdvModal
                        update_event={this.updateEvent}
                        delete_event={this.deleteEvent}
                        closeModal={this.closeRdvEditdModal}
                        rdvData={rdvData}
                    />

                </Dialog>

                <Dialog
                    open={showAbsEditModal}
                    fullWidth
                    maxWidth="xs"
                    onClose={this.closeAbsEditdModal}
                    aria-labelledby="form-abs"
                >

                    <ModifAbsModal
                        update_event={this.updateEvent}
                        delete_event={this.deleteEvent}
                        closeModal={this.closeAbsEditdModal}
                        absId={absId}
                        absData={absData}
                    />

                </Dialog>
            </>
        );
    }
}


const mapStateToProps = (state) => ({
    socketMessage: state.alerteReducer.socketMessage,
});

AgendaPage.propTypes = {
    socketMessage: PropTypes.shape({
        event: PropTypes.string,
        debut: PropTypes,
        patient: PropTypes.objectOf(PropTypes.string),
        confirme: PropTypes.bool,
    }).isRequired,
};


export default connect(mapStateToProps)(AgendaPage);

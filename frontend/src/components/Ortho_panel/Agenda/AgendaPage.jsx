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
import * as api from '#api';
import AddContainer from './AddContainer';
import EditContainer from './EditContainer';
import { RaisonDialog } from '#components/share';

const colorRdvConfirme = '#7fdae6';
const colorRdvNonConfirme = '#2737d6';
const colorAbsence = '#9df0c7';

/**
 *  Créer un event object pour fullcalendar à partir des donnée fetch
 * @param {object} data : data d'une absence fetch au serveur
 */
function createAbsObject(data) {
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
function createRdvObject(data) {
    return {
        id: `${data.id}-rdv`,
        start: data.debut,
        end: data.fin,
        title: data.patient,
        backgroundColor: data.confirme ? colorRdvConfirme : colorRdvNonConfirme,
        extendedProps: {
            type: 'rdv',
            confirme: data.confirme,
            commentaire: data.commentaire,
            pris_par: data.pris_par,
        },
    };
}

class AgendaPage extends Component {
    calendar = React.createRef();

    constructor() {
        super();
        this.state = {
            hiddenDays: [0],
            businessHours: [],
            showAddModal: false,
            showEditModal: false,
            showRaisonDialog: false,
            eventDropInfo: {},
            raison: '',
            type: '',
            rdvData: {},
            absData: {},
            selectedCell: {},
        };
        this.handleDrop = this.handleDrop.bind(this);
        this.handleEventDropResize = this.handleEventDropResize.bind(this);
        this.confirmRdvDrop = this.confirmRdvDrop.bind(this);
        this.cancelRdvDrop = this.cancelRdvDrop.bind(this);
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
        }
        return null;
    }


    /**
     * Fetch les absences du serveur
     * @param info: permet de récupérer la range de date
     * @param successCallback: récupére une liste d'event
     */
    getAbsences = (info, successCallback) => {
        api.getAbsences(info.startStr, info.endStr)
            .then((response) => {
                const absDatas = response.data;
                const listAbs = [];
                absDatas.forEach((data) => {
                    const rdv = createAbsObject(data);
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
        api.getParam()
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
        api.getRdvs(info.startStr, info.endStr)
            .then((response) => {
                const rdvDatas = response.data;
                const listRdv = [];
                rdvDatas.forEach((data) => {
                    const rdv = createRdvObject(data);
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
            newEvent = createRdvObject(newEventData);
        } else if (type === 'abs') {
            newEvent = createAbsObject(newEventData);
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
     * Ouvre le modal d'absence ou de rendez-vous lors d'un clic sur un événement
     */
    handleEventClick = (info) => {
        const { type } = info.event.extendedProps;
        let { id } = info.event;
        [id] = id.split('-');
        if (type === 'abs') {
            this.setState({ absData: info.event });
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
    closeEditModal = () => {
        this.setState({ showEditModal: false });
    };

    openRdvEditModal = () => {
        this.setState({ showEditModal: true, type: 'rdv' });
    };

    /* Control l'affichage du modal d'edition d'une absence */
    closeAbsEditdModal = () => {
        this.setState({ showEditModal: false });
    };

    openAbsEditModal = () => {
        this.setState({ showEditModal: true, type: 'abs' });
    };


    handleInputChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
    }

    /**
     * L'ortho a annulé le déplacement du rendez-vous, par conséquent, on ferme le raison
     * dialogue et on replace le rendez-vous où il était avant le déplacement.
     */
    cancelRdvDrop() {
        const { eventDropInfo } = this.state;
        eventDropInfo.revert();
        this.setState({ showRaisonDialog: false, raison: '' });
    }

    /**
     * l'ortho a confirmé le déplacement du rendez-vous, par conséquent, on ferme le raison dialogue
     * et on déplace le rendez-vous
     */
    confirmRdvDrop() {
        const { eventDropInfo, raison } = this.state;
        this.handleEventDropResize(eventDropInfo, raison);
        this.setState({ showRaisonDialog: false, raison: '' });
    }

    /**
     * Affiche le dialog de raison avant de bouger le rendez-vous confirmé, sauf pour une absence
     */
    handleDrop(eventDropInfo) {
        this.setState({ eventDropInfo });
        const { event } = eventDropInfo;
        const { type, confirme } = event.extendedProps;
        if (type === 'abs') {
            this.handleEventDropResize(eventDropInfo);
        } else if (type === 'rdv' && confirme) {
            this.setState({ showRaisonDialog: true });
        }
    }

    /**
     * Met à jour l'event lorsque l'utilisateur le déplace sur le calendrier
     */
    handleEventDropResize(eventDropInfo, raison = '') {
        const { event } = eventDropInfo;
        const id = event.id.split('-')[0];
        const { type } = event.extendedProps;
        if (type === 'abs') {
            const data = {
                debut: event.start,
                fin: event.end,
                raison: event.title,
            };
            this.modifAbs(data, id);
        } else if (type === 'rdv') {
            const data = {
                debut: event.start,
                fin: event.end,
                commentaire: event.extendedProps.commentaire,
                confirme: event.extendedProps.confirme,
                raison,
            };
            this.modifRdv(data, id);
        }
    }


    /**
     * Envoie les modifications du rendez-vous à la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     * @param  {int} id: id du rendez-vous
     */
    modifRdv(data, id) {
        api.updateRdv(id, data)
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
        api.updateAbs(id, data)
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
        if (!handler) return null;
        return handler(socketMessage, 'rdv');
    }


    render() {
        const {
            businessHours, absData, selectedCell, showAddModal, hiddenDays,
            rdvData, showEditModal, type, showRaisonDialog, raison,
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
                        eventDrop={this.handleDrop}
                        eventResize={this.handleEventDropResize}
                        defaultView="timeGridWeek"
                        fixedWeekCount={false}
                        plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin]}
                        eventSources={[
                            { id: 'rdv', events: this.getRdvs }, { id: 'abs', events: this.getAbsences },
                        ]}
                    />
                )}

                <RaisonDialog
                    raison={raison}
                    show={showRaisonDialog}
                    title="Vous avez changé la date du rendez-vous, veuillez indiquer une raison pour le patient (Optionnel)"
                    buttonText="Modifier"
                    buttonType="normal"
                    tooltip="Un email sera envoyé au patient"
                    handleConfirme={this.confirmRdvDrop}
                    handleClose={this.cancelRdvDrop}
                    handleInputChange={this.handleInputChange}
                />

                <Dialog
                    open={showAddModal}
                    fullWidth
                    maxWidth="xs"
                    onClose={this.closeAddModal}
                    aria-labelledby="form-add-event"
                >
                    <AddContainer
                        newEvent={this.addEvent}
                        selectedCell={selectedCell}
                        closeModal={this.closeAddModal}
                    />

                </Dialog>

                <Dialog
                    open={showEditModal}
                    fullWidth
                    maxWidth="xs"
                    onClose={this.closeEditModal}
                    aria-labelledby="form-rdv"
                >

                    <EditContainer
                        type={type}
                        newEvent={this.addEvent}
                        updateEvent={this.updateEvent}
                        deleteEvent={this.deleteEvent}
                        closeModal={this.closeEditModal}
                        rdvData={rdvData}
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
    }),
};

AgendaPage.defaultProps = {
    socketMessage: null,
};

export default connect(mapStateToProps)(AgendaPage);

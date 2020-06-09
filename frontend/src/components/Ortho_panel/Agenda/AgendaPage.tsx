import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Dialog } from '@material-ui/core';
import {
    EventInput, BusinessHoursInput, View, EventApi,
} from '@fullcalendar/core';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import dayGridPlugin from '@fullcalendar/daygrid';
// @ts-ignore
import frLocale from '@fullcalendar/core/locales/fr';
import './fullcalendar.scss'; // webpack must be configured to do this
import interactionPlugin from '@fullcalendar/interaction';
import * as api from '#api';
import AddContainer from './AddContainer';
import EditContainer from './EditContainer';
import { RaisonDialog } from '#share';
import {
    Type, Mode, SocketRdvEvent, ValidatedAbsData, ValidatedRdvData, Event, SelectedCell,
    EventDropInfo, EventClick, EventResizeInfo,
} from '#interfaces';
import { isOfType } from '#helper';

const COLOR_RDV_CONFIRME = '#7fdae6';
const COLOR_RDV_NON_CONFIRME = '#2737d6';
const COLOR_ABSENCE = '#9df0c7';

/**
 *  Créer un event object pour fullcalendar à partir des donnée fetch
 * @param {object} data : data d'une absence fetch au serveur
 */
function createAbsObject(data: ValidatedAbsData) {
    return {
        id: `${data.id}-abs`,
        start: data.debut,
        end: data.fin,
        title: data.raison,
        backgroundColor: COLOR_ABSENCE,
        extendedProps: {
            type: 'abs',
        },
    };
}

/**
 *  Créer un event object pour fullcalendar à partir des donnée fetch
 * @param {object} data : data d'un rendez-vous fetch au serveur
 */
function createRdvObject(data: ValidatedRdvData) {
    return {
        id: `${data.id}-rdv`,
        start: data.debut,
        end: data.fin,
        title: data.patient,
        backgroundColor: data.confirme ? COLOR_RDV_CONFIRME : COLOR_RDV_NON_CONFIRME,
        extendedProps: {
            type: 'rdv',
            confirme: data.confirme,
            commentaire: data.commentaire,
            pris_par: data.prisPar,
        },
    };
}

/**
 * Fetch les absences du serveur
 * @param info: permet de récupérer la range de date
 * @param successCallback: récupére une liste d'event
 */
function getAbsences(info: any, successCallback: (list: EventInput[]) => void) {
    api.getAbsences(info.startStr, info.endStr).then((res) => {
        const absDatas: Array<ValidatedAbsData> = res.data;
        const listAbs = absDatas.map((data) => createAbsObject(data));
        successCallback(listAbs);
    });
}

/**
 * Fetch les rendez-vous du serveur
 * @param info: permet de récupérer la range de date
 * @param successCallback: récupére une liste d'event
 */
function getRdvs(info: any, successCallback: (list: EventInput[]) => void) {
    api.getRdvs(info.startStr, info.endStr).then((res) => {
        const rdvDatas: Array<ValidatedRdvData> = res.data;
        const listRdv = rdvDatas.map((data) => createRdvObject(data));
        successCallback(listRdv);
    });
}

class AgendaPage extends Component<Props, State> {
    calendar = React.createRef<FullCalendar>();

    constructor(props: Props) {
        super(props);
        this.state = {
            nbOpenWeek: 0,
            businessHours: false,
            mode: Mode.add,
            showModal: false,
            showRaisonDialog: false,
            eventDropInfo: undefined,
            raison: '',
            type: Type.rdv,
            eventData: undefined,
            selectedCell: undefined,
        };
        this.handleDrop = this.handleDrop.bind(this);
        this.handleEventDropResize = this.handleEventDropResize.bind(this);
        this.confirmRdvDrop = this.confirmRdvDrop.bind(this);
        this.cancelRdvDrop = this.cancelRdvDrop.bind(this);
        this.openWeek = this.openWeek.bind(this);
    }

    /**
     * Load les business hours
     */
    componentDidMount() { this.getBusinessHours(); }

    /**
     * Récupére les changements de messages du socket
     */
    componentDidUpdate(prevProps: Props) {
        const { socketMessage } = this.props;
        if (socketMessage && prevProps.socketMessage !== socketMessage) {
            this.socketListener(socketMessage);
        }
    }

    /**
     * Renvoie la fonction qui gére l'évnément du websocket
     * @param {*} event: événement du websocket
     */
    getEventHandler(event: Event) {
        if (event === Event.RDV_CANCELED) return this.deleteEvent;
        if (event === Event.RDV_CREATED) return this.addEvent;
        return null;
    }

    /**
     * Charge du serveur les horaire des jours de travail
     */
    async getBusinessHours() {
        const businessHours: BusinessHoursInput = [];
        const data = await api.getParam().then((res) => res.data);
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
        this.setState({ businessHours, nbOpenWeek: data.nb_semaineOuverte_rdv });
    }


    /**
     * Ajoute un événement quand celui-ci vient juste d'être créé ou modifié sur le serveur
     * @param {object} newEventData: info du nouvel événement
     * @param {str} type: type d'événement (absence "abs" ou rendez-vous "rdv")
     */
    addEvent = (newEventData: ValidatedAbsData | ValidatedRdvData, type: Type) => {
        if (!this.calendar.current) throw new Error('calendar n\'est pas définis');
        const calendar = this.calendar.current.getApi();
        let newEvent;
        if (type === Type.rdv && isOfType<ValidatedRdvData>(newEventData, 'confirme')) newEvent = createRdvObject(newEventData);
        else if (type === Type.abs) newEvent = createAbsObject(newEventData);
        else throw new Error('invalide type (abs ou rdv)');
        calendar.addEvent(newEvent, type);
    };

    /**
     * Met à jour l'affichage d'un event quand celui-ci a été modifié sur le serveur
     * @param eventInfo: data de l'event modifié
     * @param type: "abs" ou "rdv"
     */
    updateEvent = (eventInfo: ValidatedRdvData | ValidatedAbsData, type: Type) => {
        if (!this.calendar.current) throw new Error('calendar n\'est pas définis');
        const calendar = this.calendar.current.getApi();
        const event = calendar.getEventById(`${eventInfo.id}-${type}`);
        if (!event) throw new Error('event est null');
        event.setDates(eventInfo.debut, eventInfo.fin);
        if (type === Type.rdv && isOfType<ValidatedRdvData>(eventInfo, 'confirme')) {
            event.setExtendedProp('confirme', eventInfo.confirme);
            event.setExtendedProp('commentaire', eventInfo.commentaire);
            event.setProp('backgroundColor', eventInfo.confirme ? COLOR_RDV_CONFIRME : COLOR_RDV_NON_CONFIRME);
        } else if (type === Type.abs) {
            event.setProp('title', eventInfo.raison);
        }
    };

    /**
     * Supprime un event de l'affichage quand celui-ci a été supprimé sur le serveur
     */
    deleteEvent = ({ id }: {id: number}, type: Type) => {
        if (!this.calendar.current) throw new Error('calendar n\'est pas définis');
        const calendar = this.calendar.current.getApi();
        const event = calendar.getEventById(`${id}-${type}`);
        if (event) event.remove();
    };

    /**
     * Ouvre le modal d'absence ou de rendez-vous lors d'un clic sur un événement
     */
    handleEventClick = (info: EventClick) => {
        const { type } = info.event.extendedProps;
        this.setState({ eventData: info.event });
        if (type === Type.abs) this.openAbsEditModal();
        else if (type === Type.rdv) this.openRdvEditModal();
    };

    /**
     * Récupére les dates selectionné dans le calendrier et ouvre le modal d'ajout
     */
    handleDateSelect = (info: SelectedCell) => {
        this.setState({
            showModal: true,
            mode: Mode.add,
            selectedCell: { ...info },
        });
    };


    closeModal = () => { this.setState({ showModal: false }); };

    /* Control l'affichage du modal d'edition d'un rdv */
    openRdvEditModal = () => {
        this.setState({ showModal: true, mode: Mode.add, type: Type.rdv });
    };

    /* Control l'affichage du modal d'edition d'une absence */
    openAbsEditModal = () => {
        this.setState({ showModal: true, mode: Mode.edit, type: Type.abs });
    };

    handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        this.setState((state) => ({ ...state, [e.target.name]: e.target.value }));
    }

    /**
     * L'ortho a annulé le déplacement du rendez-vous, par conséquent, on ferme le raison
     * dialogue et on replace le rendez-vous où il était avant le déplacement.
     */
    cancelRdvDrop() {
        const { eventDropInfo } = this.state;
        if (eventDropInfo) eventDropInfo.revert();
        this.setState({ showRaisonDialog: false, raison: '' });
    }

    /**
     * l'ortho a confirmé le déplacement du rendez-vous, par conséquent, on ferme le raison dialogue
     * et on déplace le rendez-vous
     */
    confirmRdvDrop() {
        const { eventDropInfo, raison } = this.state;
        if (eventDropInfo) this.handleEventDropResize(eventDropInfo, raison);
        this.setState({ showRaisonDialog: false, raison: '' });
    }

    /**
     * Affiche le dialog de raison avant de bouger le rendez-vous confirmé, sauf pour une absence
     */
    handleDrop(eventDropInfo: EventDropInfo) {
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
    handleEventDropResize(eventDropInfo : EventDropInfo | EventResizeInfo, raison = '') {
        const { event } = eventDropInfo;
        if (!event.start || !event.end) throw new Error('event n\'a pas de début/fin');
        const id = Number(event.id.split('-')[0]);
        const { type } = event.extendedProps;
        if (type === Type.abs) {
            const data: ValidatedAbsData = {
                debut: event.start,
                fin: event.end,
                raison: event.title, // motif de l'absence
            };
            this.modifAbs(data, id);
        } else if (type === Type.rdv) {
            const data: ValidatedRdvData = {
                debut: event.start,
                fin: event.end,
                commentaire: event.extendedProps.commentaire,
                confirme: event.extendedProps.confirme,
                raison, // raison de la modification du rendez-vous
            };
            this.modifRdv(data, id);
        }
    }


    /**
     * Envoie les modifications du rendez-vous à la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     * @param  {int} id: id du rendez-vous
     */
    async modifRdv(data: ValidatedRdvData, id: number) {
        const updatedRdv: ValidatedRdvData = await api.updateRdv(id, data).then((res) => res.data);
        this.updateEvent(updatedRdv, Type.rdv);
    }

    /**
     * Met à jour l'absence dans la Base de donnée
     * @param  {obj} data: data à envoyer à la Base de donnée
     * @param {int} id: id de l'absence
     */
    async modifAbs(data: ValidatedAbsData, id: number) {
        const updatedAbs: ValidatedAbsData = await api.updateAbs(id, data).then((res) => res.data);
        this.updateEvent(updatedAbs, Type.abs);
    }

    /**
     * Met à jour l'agenda en tant réel via les messages du socket
     * @param {object} socketMessage
     */
    socketListener(socketMessage: SocketRdvEvent) {
        const { event } = socketMessage;
        const handler = this.getEventHandler(event);
        if (!handler) return null;
        return handler(socketMessage, Type.rdv);
    }

    openWeek(dayInfo: {view: View; date: Date; allDay?: boolean | undefined; el: HTMLElement}) {
        const { nbOpenWeek } = this.state;
        const limitDay = new Date();
        limitDay.setDate(limitDay.getDate() + nbOpenWeek * 7);
        if (dayInfo.date < new Date() || dayInfo.date >= limitDay) dayInfo.el.classList.add('fc-nonbusiness');
    }


    render() {
        const {
            businessHours, selectedCell, mode,
            showModal, type, showRaisonDialog, raison, eventData,
        } = this.state;
        return (
            <>
                {businessHours && (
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
                        hiddenDays={[0]}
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
                        dayRender={this.openWeek}
                        defaultView="timeGridWeek"
                        fixedWeekCount={false}
                        plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin]}
                        eventSources={[
                            { id: 'rdv', events: getRdvs }, { id: 'abs', events: getAbsences },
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
                    open={showModal}
                    fullWidth
                    maxWidth="xs"
                    onClose={this.closeModal}
                    aria-labelledby="form-add-event"
                >
                    {{
                        [Mode.add]: selectedCell && (
                            <AddContainer
                                newEvent={this.addEvent}
                                selectedCell={selectedCell}
                                closeModal={this.closeModal}
                            />
                        ),
                        [Mode.edit]: eventData && (
                            <EditContainer
                                type={type}
                                newEvent={this.addEvent}
                                updateEvent={this.updateEvent}
                                deleteEvent={this.deleteEvent}
                                closeModal={this.closeModal}
                                eventData={eventData}
                            />
                        ),
                        [Mode.detail]: <div>Erreur</div>,
                    }[mode]}

                </Dialog>
            </>
        );
    }
}


const mapStateToProps = (state: any) => ({
    socketMessage: state.alerteReducer.socketMessage,
});

interface Props {
    socketMessage?: SocketRdvEvent,
}

interface State {
    nbOpenWeek: number
    businessHours:BusinessHoursInput,
    mode: Mode,
    showModal: boolean
    showRaisonDialog: boolean,
    eventDropInfo: EventDropInfo | undefined,
    raison: string
    type: Type,
    eventData?: EventApi,
    selectedCell?: SelectedCell,
}

export default connect(mapStateToProps)(AgendaPage);

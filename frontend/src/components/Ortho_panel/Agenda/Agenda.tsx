import React, { Component } from 'react';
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
import AddContainer from './AddContainer';
import EditContainer from './EditContainer';
import { RaisonDialog } from '#share';
import {
    Type, Mode, ValidatedAbsData, ValidatedRdvData, SelectedCell,
    EventDropInfo, EventClick, EventResizeInfo,
} from '#components/Interfaces';


class AgendaContainer extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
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
     * Ouvre le modal d'absence ou de rendez-vous lors d'un clic sur un événement
     */
    handleEventClick = (info: EventClick) => {
        const { type } = info.event.extendedProps;
        this.setState({ eventData: info.event });
        if (type === Type.abs) this.openEditModal(Type.abs);
        else if (type === Type.rdv) this.openEditModal(Type.rdv);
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
    openEditModal = (type: Type) => {
        this.setState({ showModal: true, mode: Mode.edit, type });
    };

    handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        this.setState({ raison: e.currentTarget.value });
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
        const { eventDropInfo } = this.state;
        if (eventDropInfo) this.handleEventDropResize(eventDropInfo);
        this.setState({ showRaisonDialog: false, raison: '' });
    }

    /**
     * Affiche le dialog de raison avant de bouger le rendez-vous confirmé, sauf pour une absence
     */
    handleDrop(eventDropInfo: EventDropInfo) {
        this.setState({ eventDropInfo });
        const { event } = eventDropInfo;
        const { type, confirme } = event.extendedProps;
        if (type === 'abs') this.handleEventDropResize(eventDropInfo);
        else if (type === 'rdv' && confirme) this.setState({ showRaisonDialog: true });
    }

    /**
     * Met à jour l'event lorsque l'utilisateur le déplace ou le resize sur le calendrier
     */
    handleEventDropResize(eventDropInfo : EventDropInfo | EventResizeInfo) {
        const { raison } = this.state;
        const { event } = eventDropInfo;
        const { updateAbs, updateRdv } = this.props;
        if (!event.start || !event.end) throw new Error('event n\'a pas de début/fin');
        const id = Number(event.id.split('-')[0]);
        const { type } = event.extendedProps;
        if (type === Type.abs) {
            const data: ValidatedAbsData = {
                debut: event.start,
                fin: event.end,
                raison: event.title, // motif de l'absence
            };
            updateAbs(data, id);
        } else if (type === Type.rdv) {
            const data: ValidatedRdvData = {
                debut: event.start,
                fin: event.end,
                commentaire: event.extendedProps.commentaire,
                confirme: event.extendedProps.confirme,
                raison, // raison de la modification du rendez-vous
            };
            updateRdv(data, id);
        }
    }


    openWeek(dayInfo: {view: View; date: Date; allDay?: boolean | undefined; el: HTMLElement}) {
        const { nbOpenWeek } = this.props;
        const limitDay = new Date();
        limitDay.setDate(limitDay.getDate() + nbOpenWeek * 7);
        if (dayInfo.date < new Date() || dayInfo.date >= limitDay) dayInfo.el.classList.add('fc-nonbusiness');
    }

    render() {
        const {
            selectedCell, mode, showModal, type, showRaisonDialog, raison, eventData,
        } = this.state;
        const {
            calendarRef, businessHours, getAbsences, getRdvs, addEvent, deleteEvent, updateEvent,
        } = this.props;
        return (
            <>
                {businessHours && (
                    <FullCalendar
                        ref={calendarRef}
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
                                newEvent={addEvent}
                                selectedCell={selectedCell}
                                closeModal={this.closeModal}
                            />
                        ),
                        [Mode.edit]: eventData && (
                            <EditContainer
                                type={type}
                                newEvent={addEvent}
                                updateEvent={updateEvent}
                                deleteEvent={deleteEvent}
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


interface Props {
    getRdvs: (info: any, successCallback: (list: EventInput[]) => void) => void,
    getAbsences: (info: any, successCallback: (list: EventInput[]) => void) => void,
    addEvent: (newEventData: ValidatedAbsData | ValidatedRdvData, type: Type) => void,
    updateEvent: (eventInfo: ValidatedAbsData | ValidatedRdvData, type: Type) => void,
    deleteEvent: ({ id }: { id: number; }, type: Type) => void,
    updateRdv: (data: ValidatedRdvData, id: number) => Promise<void>,
    updateAbs: (data: ValidatedAbsData, id: number) => Promise<void>,
    calendarRef: React.RefObject<FullCalendar>,
    businessHours:BusinessHoursInput,
    nbOpenWeek: number,
}

interface State {
    mode: Mode,
    showModal: boolean
    showRaisonDialog: boolean,
    eventDropInfo?: EventDropInfo,
    raison: string
    type: Type,
    eventData?: EventApi,
    selectedCell?: SelectedCell,
}

export default AgendaContainer;

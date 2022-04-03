import React, { Component } from 'react';
import {
    EventInput, BusinessHoursInput, EventApi, ViewApi,
} from '@fullcalendar/core';
import FullCalendar, { DateSelectArg, EventClickArg } from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import dayGridPlugin from '@fullcalendar/daygrid';
// @ts-ignore
import frLocale from '@fullcalendar/core/locales/fr';
import interactionPlugin from '@fullcalendar/interaction';
import {
    Type,
    EventDropInfo, Absence, RendezVous, UpdateAbsData, UpdateRdvData,
} from 'types';
import AddEventDialog from 'components/doctor-panel/Agenda/dialogs/add-event-dialog';
import EditRendezVousDialog from 'components/doctor-panel/Agenda/dialogs/edit-rendez-vous-dialog';
import EditAbsenceDialog from 'components/doctor-panel/Agenda/dialogs/edit-absence-dialog';
import moment from 'moment';
import { RaisonDialog } from '#share';

class AgendaContainer extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            showRaisonDialog: false,
            showEditDialog: { rdv: false, abs: false },
            eventDropInfo: undefined,
            showAddDialog: false,
            raison: '',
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
    handleEventClick = (info: EventClickArg) => {
        const { type } = info.event.extendedProps;
        this.setState({ eventData: info.event });
        if (type === Type.abs) this.openEditModal(Type.abs);
        else if (type === Type.rdv) this.openEditModal(Type.rdv);
    };

    /**
     * Récupére les dates selectionné dans le calendrier et ouvre le modal d'ajout
     */
    handleDateSelect = (info: DateSelectArg) => {
        this.setState({
            showAddDialog: true,
            selectedCell: { ...info },
        });
    };

    /* Control l'affichage du modal d'edition d'un rdv */
    openEditModal = (type: Type) => {
        if (type === Type.rdv) {
            this.setState({ showEditDialog: { abs: false, rdv: true } });
        } else {
            this.setState({ showEditDialog: { abs: true, rdv: false } });
        }
    };

    handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        this.setState({ raison: e.currentTarget.value });
    };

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
        if (eventDropInfo) this.handleEventDropResize(eventDropInfo.event);
        this.setState({ showRaisonDialog: false, raison: '' });
    }

    /**
     * Affiche le dialog de raison avant de bouger le rendez-vous confirmé, sauf pour une absence
     */
    handleDrop(eventDropInfo: EventDropInfo) {
        this.setState({ eventDropInfo });
        const { event } = eventDropInfo;
        const { type, confirme } = event.extendedProps;
        if (type === 'rdv' && confirme) this.setState({ showRaisonDialog: true });
        else this.handleEventDropResize(event);
    }

    /**
     * Met à jour l'event lorsque l'utilisateur le déplace ou le resize sur le calendrier
     */
    handleEventDropResize(event : EventApi) {
        const { raison } = this.state;
        const { updateAbs, updateRdv } = this.props;
        if (!event.start || !event.end) return;
        const id = Number(event.id.split('-')[0]);
        const { type } = event.extendedProps;
        if (type === Type.abs) {
            const data: UpdateAbsData = {
                start: event.start.toISOString(),
                end: event.end.toISOString(),
                reason: event.title, // motif de l'absence
            };
            updateAbs(data, id);
        } else if (type === Type.rdv) {
            const data: UpdateRdvData = {
                start: event.start.toISOString(),
                end: event.end.toISOString(),
                comment: event.extendedProps.commentaire,
                confirm: event.extendedProps.confirme,
                reason: raison, // raison de la modification du rendez-vous
            };
            updateRdv(data, id);
        }
    }

    /* TODO replace with hook for dayRender prop */
    openWeek(dayInfo: {view: ViewApi; date: Date; allDay?: boolean | undefined; el: HTMLElement}) {
        const { nbOpenWeek } = this.props;
        const limitDay = new Date();
        limitDay.setDate(limitDay.getDate() + nbOpenWeek * 7 - 1);
        if (dayInfo.date < new Date() || dayInfo.date >= limitDay) dayInfo.el.classList.add('fc-nonbusiness');
    }

    render() {
        const {
            selectedCell, showAddDialog, showRaisonDialog, raison, eventData,
            showEditDialog,
        } = this.state;
        const {
            calendarRef, businessHours, getAbsences, getRdvs,
        } = this.props;
        return (
            <>
                {businessHours && (
                    <FullCalendar
                        ref={calendarRef}
                        headerToolbar={{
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
                        slotMinTime="07:00:00"
                        slotMaxTime="20:00:00"
                        slotDuration="00:15:00"
                        businessHours={businessHours}
                        nowIndicator
                        locales={[frLocale]}
                        editable
                        eventOverlap={false}
                        select={this.handleDateSelect}
                        eventClick={this.handleEventClick}
                        eventDrop={this.handleDrop}
                        eventResize={({ event }) => this.handleEventDropResize(event)}
                        initialView="timeGridWeek"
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
                    title="Vous avez changé la date du rendez-vous, veuillez indiquer une raison pour le Patient (Optionnel)"
                    buttonText="Modifier"
                    buttonType="normal"
                    tooltip="Un email sera envoyé au Patient"
                    handleConfirm={this.confirmRdvDrop}
                    handleClose={this.cancelRdvDrop}
                    handleInputChange={this.handleInputChange}
                />
                <AddEventDialog
                    open={showAddDialog}
                    onClose={() => this.setState({ showAddDialog: false })}
                    start={moment(selectedCell?.start).format('YYYY-MM-DD HH:mm')}
                    end={moment(selectedCell?.start).format('YYYY-MM-DD HH:mm')}
                />
                {eventData && (
                    <EditRendezVousDialog
                        open={showEditDialog.rdv}
                        onClose={() => this.setState(
                            { showEditDialog: { abs: false, rdv: false } },
                        )}
                        rdv={eventData as unknown as RendezVous}
                    />
                )}
                {eventData && (
                    <EditAbsenceDialog
                        open={showEditDialog.abs}
                        onClose={() => this.setState(
                            { showEditDialog: { abs: false, rdv: false } },
                        )}
                        abs={eventData as unknown as Absence}
                    />
                )}
            </>
        );
    }
}

interface Props {
    getRdvs: (info: any, successCallback: (list: EventInput[]) => void) => void,
    getAbsences: (info: any, successCallback: (list: EventInput[]) => void) => void,
    updateRdv: (data: UpdateRdvData, id: number) => Promise<void>,
    updateAbs: (data: UpdateAbsData, id: number) => Promise<void>,
    calendarRef: React.MutableRefObject<FullCalendar | null>,
    businessHours:BusinessHoursInput,
    nbOpenWeek: number,
}

interface State {
    showAddDialog: boolean
    showEditDialog: {rdv: boolean, abs: boolean}
    showRaisonDialog: boolean
    eventDropInfo?: EventDropInfo
    raison: string
    eventData?: EventApi
    selectedCell?: DateSelectArg
}

export default AgendaContainer;

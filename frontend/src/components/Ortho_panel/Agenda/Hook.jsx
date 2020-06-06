import React, { useState, useEffect, useCallback } from 'react';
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


function AgendaPage({
    socketMessage,
}) {
    const calendar = React.createRef();
    const [businessHours, setbusinessHours] = useState(null);
    const [selectedCell, setSelectedCell] = useState(null);
    const [eventData, setEventData] = useState({});
    const [eventType, setEventType] = useState('');
    const [showEditModal, setEditModal] = useState(false);
    const [showAddModal, setAddModal] = useState(false);
    const [showRaisonDialog, setRaisonDialog] = useState(false);
    const [eventDropInfo, setEventDropInfo] = useState(null);
    const [raison, setRaison] = useState('');

    /**
     * Fetch les absences du serveur
     * @param info: permet de récupérer la range de date
     * @param successCallback: récupére une liste d'event
     */
    async function getAbsences(info, successCallback) {
        const absDatas = await api.getAbsences(info.startStr, info.endStr).then((res) => res.data);
        const listAbs = absDatas.map((data) => createAbsObject(data));
        successCallback(listAbs);
    }

    /**
     * Fetch les rendez-vous du serveur
     * @param info: permet de récupérer la range de date
     * @param successCallback: récupére une liste d'event
     */
    async function getRdvs(info, successCallback) {
        const rdvDatas = await api.getRdvs(info.startStr, info.endStr).then((res) => res.data);
        const listRdv = rdvDatas.map((data) => createRdvObject(data));
        successCallback(listRdv);
    }


    /**
     * Ajoute un événement quand celui-ci vient juste d'être créé ou modifié sur le serveur
     * @param {object} newEventData: info du nouvel événement
     * @param {str} type: type d'événement (absence "abs" ou rendez-vous "rdv")
     */
    const addEvent = useCallback((newEventData, type) => {
        const calendarApi = calendar.current.getApi();
        let newEvent = {};
        if (type === 'rdv') newEvent = createRdvObject(newEventData);
        else if (type === 'abs') newEvent = createAbsObject(newEventData);
        calendarApi.addEvent(newEvent, type);
    }, [calendar]);

    /**
     * Supprime un event de l'affichage quand celui-ci a été supprimé sur le serveur
     */
    const deleteEvent = useCallback(({ id }, type) => {
        const calendarApi = calendar.current.getApi();
        const event = calendarApi.getEventById(`${id}-${type}`);
        if (event) event.remove();
    }, [calendar]);

    const getEventHandler = useCallback((event) => {
        if (event === 'RDV_CANCELED') return deleteEvent;
        if (event === 'RDV_CREATED') return addEvent;
        return null;
    }, [addEvent, deleteEvent]);

    /**
     * Met à jour l'agenda en tant réel via les messages du socket
     * @param {object} socketMessage
     */
    useEffect(() => {
        (() => {
            if (!socketMessage) return null;
            const { event } = socketMessage;
            const handler = getEventHandler(event);
            if (!handler) return null;
            return handler(socketMessage, 'rdv');
        })();
    }, [socketMessage, getEventHandler]);

    useEffect(() => {
        (async function getBusinessHours() {
            const data = await api.getParam().then((res) => res.data);
            const busHours = [];
            ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'].forEach((jour, index) => {
                if (data[jour].jourOnOff === false) return;
                busHours.push(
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
            setbusinessHours(busHours);
        }());
    }, []);

    /**
     * Met à jour l'affichage d'un event quand celui-ci a été modifié sur le serveur
     * @param evData: data de l'event modifié
     * @param type: "abs" ou "rdv"
     */
    function updateEvent(evData, type) {
        const calendarApi = calendar.current.getApi();
        const event = calendarApi.getEventById(`${evData.id}-${type}`);
        event.setDates(evData.debut, evData.fin);
        if (type === 'rdv') {
            event.setExtendedProp('confirme', evData.confirme);
            event.setExtendedProp('commentaire', evData.commentaire);
            event.setProp('backgroundColor', evData.confirme ? colorRdvConfirme : colorRdvNonConfirme);
        } else if (type === 'abs') {
            event.setProp('title', evData.raison);
        }
    }

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     * @param  {int} id: id du rendez-vous
     */
    async function modifRdv(data, id) {
        const updatedRdv = await api.updateRdv(id, data).then((res) => res.data);
        updateEvent(updatedRdv, 'rdv');
    }

    /**
     * Met à jour l'absence dans la Base de donnée
     * @param  {obj} data: data à envoyer à la Base de donnée
     * @param {int} id: id de l'absence
     */
    async function modifAbs(data, id) {
        const updatedAbs = await api.updateAbs(id, data).then((res) => res.data);
        updateEvent(updatedAbs, 'abs');
    }

    /**
     * Met à jour l'event lorsque l'utilisateur le déplace sur le calendrier
     */
    function handleEventDropResize(eventInfo) {
        const { event } = eventInfo;
        const id = event.id.split('-')[0];
        const { type } = event.extendedProps;
        if (type === 'abs') {
            const data = {
                debut: event.start,
                fin: event.end,
                raison: event.title,
            };
            modifAbs(data, id);
        } else if (type === 'rdv') {
            const data = {
                debut: event.start,
                fin: event.end,
                commentaire: event.extendedProps.commentaire,
                confirme: event.extendedProps.confirme,
                raison,
            };
            modifRdv(data, id);
        }
    }

    /**
     * Affiche le dialog de raison avant de bouger le rendez-vous confirmé, sauf pour une absence
     */
    function handleDrop(eventInfo) {
        setEventDropInfo(eventInfo);
        const { event } = eventInfo;
        const { type, confirme } = event.extendedProps;
        if (type === 'abs') handleEventDropResize(eventInfo);
        else if (type === 'rdv' && confirme) showRaisonDialog(true);
    }


    /**
     * Ouvre le modal d'absence ou de rendez-vous lors d'un clic sur un événement
     */
    function handleEventClick(info) {
        const { type } = info.event.extendedProps;
        setEventData(info.event);
        setEventType(type);
        setEditModal(true);
    }

    /**
     * L'ortho a annulé le déplacement du rendez-vous, par conséquent, on ferme le raison
     * dialogue et on replace le rendez-vous où il était avant le déplacement.
     */
    function cancelRdvDrop() {
        eventDropInfo.revert();
        setRaison('');
        setRaisonDialog(false);
    }

    /**
     * l'ortho a confirmé le déplacement du rendez-vous, par conséquent, on ferme le raison dialogue
     * et on déplace le rendez-vous
     */
    function confirmRdvDrop() {
        handleEventDropResize(eventDropInfo, raison);
        setRaison('');
        setRaisonDialog(false);
    }

    useEffect(() => {
        if (selectedCell) setAddModal(true);
    }, [selectedCell]);

    function onChangeRaison(e) {
        setRaison(e.target.value);
    }
    const closeAddModal = useCallback(() => { setAddModal(false); }, [setAddModal]);

    return (
        <>
            {businessHours && (
                <FullCalendar
                    ref={calendar}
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
                    select={(cellInfo) => setSelectedCell(cellInfo)}
                    eventClick={handleEventClick}
                    eventDrop={handleDrop}
                    eventResize={handleEventDropResize}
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
                handleConfirme={confirmRdvDrop}
                handleClose={cancelRdvDrop}
                handleInputChange={onChangeRaison}
            />

            <Dialog
                open={showAddModal}
                fullWidth
                maxWidth="xs"
                onClose={closeAddModal}
                aria-labelledby="form-add-event"
            >
                <AddContainer
                    newEvent={addEvent}
                    selectedCell={selectedCell}
                    closeModal={closeAddModal}
                />

            </Dialog>

            <Dialog
                open={showEditModal}
                fullWidth
                maxWidth="xs"
                onClose={() => setEditModal(false)}
                aria-labelledby="form-rdv"
            >

                <EditContainer
                    type={eventType}
                    newEvent={addEvent}
                    updateEvent={updateEvent}
                    deleteEvent={deleteEvent}
                    closeModal={() => setEditModal(false)}
                    eventData={eventData}
                />

            </Dialog>
        </>
    );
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

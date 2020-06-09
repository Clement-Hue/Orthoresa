import React, { useState } from 'react';
import { connect } from 'react-redux';
import { ThunkDispatch } from 'redux-thunk';
import moment from 'moment';
import { EventApi } from '@fullcalendar/core';
import { EditRdv, RdvDetail } from './Rdv';
import * as api from '#api';
import * as actionsAlerte from '#actions/alerte';
import { formatServError } from '#helper';
import {
    ValidatedRdvData, RdvData, Mode, Type,
} from '#interfaces';


const EditRdvContainer: React.FC<Props> = ({
    closeModal, deleteEvent, newRdvMinusOne, newRdvPlusOne, newEvent, updateEvent,
    rdvData,
}) => {
    const initValues: RdvData = {
        date: moment(rdvData.start).format('YYYY-MM-DD'),
        heureDebut: moment(rdvData.start).format('HH:mm'),
        heureFin: moment(rdvData.end).format('HH:mm'),
        patient: rdvData.title, // le title c'est le prénom et nom du patient pour un rdv
        commentaire: rdvData.extendedProps.commentaire,
        confirme: rdvData.extendedProps.confirme,
        prisPar: rdvData.extendedProps.prisPar,
    };
    const rdvId = Number(rdvData.id.split('-')[0]);
    const [modal, setModal] = useState<Mode>(Mode.detail);
    const [errors, setErrors] = useState({});

    function renewRdv() {
        api.renewRdv(rdvId)
            .then((response) => {
                const newRdv: ValidatedRdvData = response.data;
                newEvent(newRdv, Type.rdv);
                newRdvPlusOne();
                closeModal();
            }).catch((err) => {
                setErrors(formatServError(err));
            });
    }

    /**
     * Supprime le rendez-vous
     */
    function handleDelete(raison = '') {
        api.deleteRdv(rdvId, raison)
            .then(() => {
                deleteEvent({ id: rdvId }, Type.rdv);
                // Met à jour l'indicateur de nouveau rendez-vous, si un rendez-vous a été supprimé
                const today = new Date();
                if (new Date(initValues.date) >= today && initValues.confirme === false) {
                    newRdvMinusOne();
                }
                closeModal();
            })
            .catch((err) => {
                setErrors(formatServError(err));
            });
    }

    return (
        <>
            {{
                [Mode.edit]: (
                    <EditRdv
                        updateEvent={updateEvent}
                        closeModal={closeModal}
                        initValues={initValues}
                        rdvId={rdvId}
                    />
                ),
                [Mode.detail]: (
                    <RdvDetail
                        handleDelete={handleDelete}
                        handleModif={() => setModal(Mode.edit)}
                        handleExtraButton={renewRdv}
                        errors={errors}
                        values={initValues}
                    />
                ),
                [Mode.add]: (<div>Erreur</div>),
            }[modal]}
        </>
    );
};

const mapDispatchToProps = (dispatch: ThunkDispatch<any, any, any>) => ({
    newRdvMinusOne: () => dispatch(actionsAlerte.newRdvMinusOne()),
    newRdvPlusOne: () => dispatch(actionsAlerte.newRdvPlusOne()),
});


interface Props {
    updateEvent: (data: ValidatedRdvData, type: Type) => void,
    closeModal: () => void,
    deleteEvent: ({ id }: { id: number }, type: Type) => void,
    newEvent: (data: ValidatedRdvData, type: Type) => void,
    newRdvMinusOne: Function,
    newRdvPlusOne: Function,
    rdvData: EventApi,
}

export default connect(null, mapDispatchToProps)(EditRdvContainer);

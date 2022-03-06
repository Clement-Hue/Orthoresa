import React, { useState } from 'react';
import moment from 'moment';
import { EventApi } from '@fullcalendar/core';
import { EditRdv, RdvDetail } from './Rdv';
import * as api from '#api';
import { formatServError } from '#helpers';
import {
    ValidatedRdvData, RdvData, Mode, Type,
} from '#types';

const EditRdvContainer: React.FC<Props> = ({
    closeModal, deleteEvent, newEvent, updateEvent,
    rdvData,
}) => {
    const initValues: RdvData = {
        date: moment(rdvData.start).format('YYYY-MM-DD'),
        heureDebut: moment(rdvData.start).format('HH:mm'),
        heureFin: moment(rdvData.end).format('HH:mm'),
        pseudo: rdvData.title, // le title c'est le prénom et nom du patient pour un rdv
        comment: rdvData.extendedProps.commentaire,
        confirm: rdvData.extendedProps.confirme,
        takeBy: rdvData.extendedProps.prisPar,
    };
    const rdvId = Number(rdvData.id.split('-')[0]);
    const [modal, setModal] = useState<Mode>(Mode.detail);
    const [errors, setErrors] = useState({});

    const renewRdv = async (nbRenew: number) => {
        try {
            const listRdv = await api.renewRdv(rdvId, nbRenew);
            listRdv.forEach((newRdv) => {
                newEvent({ ...newRdv, patient: newRdv.patient.id }, Type.rdv);
            });
            closeModal();
        } catch (err) { setErrors(formatServError(err)); }
    };

    /**
     * Supprime le rendez-vous
     */
    const handleDelete = async (raison = '') => {
        try {
            await api.deleteRdv(rdvId, raison);
            deleteEvent({ id: rdvId }, Type.rdv);
            closeModal();
        } catch (err) { setErrors(formatServError(err)); }
    };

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

interface Props {
    updateEvent: (data: ValidatedRdvData, type: Type) => void,
    closeModal: () => void,
    deleteEvent: ({ id }: { id: number }, type: Type) => void,
    newEvent: (data: ValidatedRdvData, type: Type) => void,
    rdvData: EventApi,
}

export default EditRdvContainer;

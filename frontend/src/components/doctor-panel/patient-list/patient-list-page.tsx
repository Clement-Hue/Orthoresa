import React, { useEffect, useState } from 'react';
import { Container, Tab, Badge } from '@mui/material';
import 'moment-duration-format';
import { Patient } from 'types';
import * as api from 'api';
import UnactivePatientActions from 'components/doctor-panel/patient-list/actions/unactive-patient-actions';
import ActivePatientActions from 'components/doctor-panel/patient-list/actions/active-patient-actions';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { useSelector } from 'react-redux';
import { AppState } from 'store';
import PatientList from './patient-list';
import CreatePatientDialog from './create-patient-dialog';

const PatientListPage = () => {
    const [patientList, setPatientList] = useState<Patient[]>([]);
    const [tab, setTab] = useState('0');
    const newPatient = useSelector((state: AppState) => state.realTime.newPatient);
    const newPatientList = useSelector((state: AppState) => state.counter.newPatientList);

    /**
     * Load la liste des patient et indique la page a été refresh
     */
    useEffect(() => {
        (async function getPatientList() {
            const data = await api.getPatients() ?? [];
            setPatientList(data);
        }());
    }, []);

    /**
     * Ajoute un patient à la liste
     * @param patient: information du patient dans un object
     */
    const addPatient = (patient: Patient) => {
        setPatientList((list) => [...list, patient]);
    };

    /**
     * Archive un patient lorsqu'on a cliqué sur archiver, et met à jour la liste des patient
     * affiché.
     */
    const archivePatient = async (patientId: number) => {
        await api.archivedPatient(patientId);
        setPatientList((list) => list.filter((p) => p.id !== patientId));
    };

    /**
     * Refuse le patient de la liste des patients non activé
     * @param patientId
     */
    const refusePatient = async (patientId: number) => {
        await api.refusedPatient(patientId);
        setPatientList((list) => list.filter((p) => p.id !== patientId));
    };

    /**
     * Active le patient lorsqu'on a cliqué sur le bouton accepté et met à jour la liste des
     * patient affiché
     * @param patientId: id du patient à activer
     */
    const activePatient = async (patientId: number) => {
        await api.activePatient(patientId);
        setPatientList((list) => list.map((p) => (p.id === patientId
            ? { ...p, isActive: true } : p)));
    };

    useEffect(() => {
        if (newPatient) {
            addPatient(newPatient);
        }
    }, [newPatient]);

    return (
        <Container maxWidth="md">
            <CreatePatientDialog onCreatedPatient={addPatient} />
            <TabContext value={tab}>
                <TabList
                    onChange={(e, t) => setTab(t)}
                    variant="fullWidth"
                    aria-label="Selectionner la liste des patients"
                >
                    <Tab label="Liste des patients" value="0" />

                    <Tab
                        label={(
                            <Badge badgeContent={newPatientList.length} color="success">
                                Liste des patients en attente
                            </Badge>
                        )}
                        value="1"
                    />
                </TabList>
                <TabPanel value="0">
                    <PatientList
                        patientLIst={patientList.filter((p) => p.isActive)}
                        renderActions={(patient) => (
                            <ActivePatientActions patient={patient} onArchived={archivePatient} />
                        )}
                    />
                </TabPanel>
                <TabPanel value="1">
                    <PatientList
                        patientLIst={patientList.filter((p) => !p.isActive)}
                        renderActions={(patient) => (
                            <UnactivePatientActions
                                patient={patient}
                                onRefused={refusePatient}
                                onAccepted={activePatient}
                            />
                        )}
                    />
                </TabPanel>
            </TabContext>
        </Container>
    );
};

export default PatientListPage;

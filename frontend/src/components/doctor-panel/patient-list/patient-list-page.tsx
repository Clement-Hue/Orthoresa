import React, { useCallback, useEffect, useState } from 'react';
import { Container, Tab, Badge } from '@mui/material';
import 'moment-duration-format';
import { Patient } from 'types';
import * as api from 'api';
import UnactivePatientActions from 'components/doctor-panel/patient-list/actions/unactive-patient-actions';
import ActivePatientActions from 'components/doctor-panel/patient-list/actions/active-patient-actions';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { useSelector } from 'react-redux';
import { AppState, useAppDispatch } from 'store';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import PatientList from './patient-list';
import CreatePatientDialog from './create-patient-dialog';
import { activatePatient } from '#actions/counter';

const PatientListPage = () => {
    const [tab, setTab] = useState('0');
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();
    const newPatient = useSelector((state: AppState) => state.realTime.newPatient);
    const newPatientList = useSelector((state: AppState) => state.counter.newPatientList);
    const { data: patientList } = useQuery('patients', () => api.getPatients());

    const activating = useMutation((patient: Patient) => api.activePatient(patient.id), {
        onSuccess(_data, patient) {
            queryClient.setQueryData<Patient[]>('patients', (list = []) => (
                list.map((p) => (p.id === patient.id ? { ...p, isActive: true } : p))
            ));
            dispatch(activatePatient(patient));
        },
    });

    const refusing = useMutation((patient: Patient) => api.refusedPatient(patient.id), {
        onSuccess(_data, patient) {
            queryClient.setQueryData<Patient[]>('patients', (list = []) => (
                list.filter((p) => p.id !== patient.id)));
        },
    });

    const archiving = useMutation((patient: Patient) => api.archivedPatient(patient.id), {
        onSuccess(_data, patient) {
            queryClient.setQueryData<Patient[]>('patients', (list = []) => (
                list.filter((p) => p.id !== patient.id)));
        },
    });

    /**
     * Ajoute un patient à la liste
     * @param patient: information du patient dans un object
     */
    const addPatient = useCallback((patient: Patient) => {
        queryClient.setQueryData<Patient[]>('patients', (list = []) => (
            [...list, patient]));
    }, [queryClient]);

    useEffect(() => {
        if (newPatient) {
            addPatient(newPatient);
        }
    }, [addPatient, newPatient]);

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
                        patientList={patientList?.filter((p) => p.isActive)}
                        renderActions={(patient) => (
                            <ActivePatientActions patient={patient} onArchived={archiving.mutate} />
                        )}
                    />
                </TabPanel>
                <TabPanel value="1">
                    <PatientList
                        patientList={patientList?.filter((p) => !p.isActive)}
                        renderActions={(patient) => (
                            <UnactivePatientActions
                                patient={patient}
                                onRefused={refusing.mutate}
                                onAccepted={activating.mutate}
                            />
                        )}
                    />
                </TabPanel>
            </TabContext>
        </Container>
    );
};

export default PatientListPage;

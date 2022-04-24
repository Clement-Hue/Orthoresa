import React from 'react';
import {
    mockServError, MockSocketIo, render,
} from 'test-utils';
import { fireEvent, waitFor, within } from '@testing-library/react';
import * as api from 'api';
import { mocked } from 'jest-mock';
import { messages } from 'utils';
import ListPatientPage from 'components/doctor-panel/patient-list/patient-list-page';
import { MemoryRouter } from 'react-router-dom';
import App from 'components/app';
import io from 'socket.io-client';
import routes from 'routes';
import { Patient, SocketEvent } from 'types';
import { when } from 'jest-when';

jest.mock('api');
jest.mock('socket.io-client');
const mockApi = mocked(api);
const mockIo = mocked(io);

async function renderPatientLIst() {
    const fixture = render(
        <MemoryRouter>
            <ListPatientPage />
        </MemoryRouter>,
    );
    await fixture.findByRole('cell', { name: /robert flipman/i });
    return fixture;
}

async function renderAddPatientDialog() {
    const fixture = render(
        <MemoryRouter>
            <ListPatientPage />
            ,
        </MemoryRouter>,
    );
    fireEvent.click(fixture.getByLabelText(/ajouter un patient/i));
    await fixture.findByRole('dialog', { name: /ajouter un patient/i });
    return fixture;
}

describe('List patient page', () => {
    beforeEach(async () => {
        const unactivePatient: Patient[] = [
            {
                id: 3,
                firstname: 'Fabrice',
                lastname: 'Guillet',
                isActive: false,
                rdvDuration: 1800,
                email: 'fabrice@hotmail.fr',
                phoneNumber: '0645851287',
            },
            {
                id: 4,
                firstname: 'Olivier',
                lastname: 'Pierre',
                isActive: false,
                rdvDuration: 1800,
                email: 'olivier@hotmail.fr',
                phoneNumber: '',
            },
        ];
        mockApi.getPatients.mockResolvedValue([
            {
                id: 1,
                firstname: 'Robert',
                lastname: 'Flipman',
                isActive: true,
                phoneNumber: '0321548562',
                rdvDuration: 1800,
                email: 'robert@hotmail.fr',
            },
            {
                id: 2,
                firstname: 'Jean',
                lastname: 'Valjean',
                isActive: true,
                rdvDuration: 3200,
                email: 'valjean@hotmail.fr',
            },
            ...unactivePatient,
        ]);
        when(mockApi.getPatients).calledWith({ isActive: false }).mockReturnValue(unactivePatient);
    });

    it('should display patients within lists', async () => {
        const { getByLabelText, getByRole } = await renderPatientLIst();
        const activeList = within(getByLabelText(/^liste des patients$/i));
        expect(activeList.queryByRole('cell', { name: /robert flipman/i })).toBeInTheDocument();
        expect(activeList.queryByRole('cell', { name: /robert@hotmail.fr/i })).toBeInTheDocument();
        expect(activeList.queryByRole('cell', { name: /0321548562/i })).toBeInTheDocument();
        expect(activeList.queryByRole('cell', { name: /jean valjean/i })).toBeInTheDocument();
        fireEvent.click(getByRole('tab', { name: /liste des patients en attente/i }));
        const unactiveList = within(getByLabelText(/liste des patients en attente/i));
        expect(unactiveList.queryByRole('cell', { name: /fabrice guillet/i })).toBeInTheDocument();
        expect(unactiveList.queryByRole('cell', { name: /fabrice@hotmail.fr/i })).toBeInTheDocument();
        expect(unactiveList.queryByRole('cell', { name: /0645851287/i })).toBeInTheDocument();
    });

    it('should archive a patient', async () => {
        const { getAllByRole, queryByRole } = await renderPatientLIst();
        expect(queryByRole('cell', { name: /robert flipman/i })).toBeInTheDocument();
        fireEvent.click(getAllByRole('button', { name: /archiver/i })[0]);
        const confirmDialog = queryByRole('dialog', { name: /êtes-vous sûr/i });
        expect(confirmDialog).toBeInTheDocument();
        fireEvent.click(within(confirmDialog!).getByRole('button', { name: /archiver/i }));
        await waitFor(() => {
            expect(confirmDialog).not.toBeInTheDocument();
            expect(mockApi.archivedPatient).toHaveBeenCalledWith(1);
            expect(queryByRole('cell', { name: /robert flipman/i })).not.toBeInTheDocument();
        });
    });

    it('should cancel archiving', async () => {
        const { getAllByRole, queryByRole } = await renderPatientLIst();
        fireEvent.click(getAllByRole('button', { name: /archiver/i })[0]);
        const confirmDialog = queryByRole('dialog', { name: /êtes-vous sûr/i });
        expect(confirmDialog).toBeInTheDocument();
        fireEvent.click(within(confirmDialog!).getByRole('button', { name: /annuler/i }));
        await waitFor(() => {
            expect(confirmDialog).not.toBeInTheDocument();
            expect(mockApi.archivedPatient).not.toHaveBeenCalled();
        });
    });

    it('should refuse a patient', async () => {
        const { getAllByRole, queryByRole, getByRole } = await renderPatientLIst();
        fireEvent.click(getByRole('tab', { name: /liste des patients en attente/i }));
        expect(queryByRole('cell', { name: /fabrice guillet/i })).toBeInTheDocument();
        fireEvent.click(getAllByRole('button', { name: /refuser/i })[0]);
        const confirmDialog = queryByRole('dialog', { name: /êtes-vous sûr/i });
        expect(confirmDialog).toBeInTheDocument();
        fireEvent.click(within(confirmDialog!).getByRole('button', { name: /refuser/i }));
        await waitFor(() => {
            expect(confirmDialog).not.toBeInTheDocument();
            expect(mockApi.refusedPatient).toHaveBeenCalledWith(3);
            expect(queryByRole('cell', { name: /fabrice guillet/i })).not.toBeInTheDocument();
        });
    });

    it('should cancel refusing', async () => {
        const { getAllByRole, queryByRole, getByRole } = await renderPatientLIst();
        fireEvent.click(getByRole('tab', { name: /liste des patients en attente/i }));
        fireEvent.click(getAllByRole('button', { name: /refuser/i })[0]);
        const confirmDialog = queryByRole('dialog', { name: /êtes-vous sûr/i });
        expect(confirmDialog).toBeInTheDocument();
        fireEvent.click(within(confirmDialog!).getByRole('button', { name: /annuler/i }));
        await waitFor(() => {
            expect(confirmDialog).not.toBeInTheDocument();
            expect(mockApi.archivedPatient).not.toHaveBeenCalled();
        });
    });

    it('should accept a patient', async () => {
        const {
            getAllByRole, queryByRole, getByRole,
        } = await renderPatientLIst();
        fireEvent.click(getByRole('tab', { name: /liste des patients en attente/i }));
        expect(queryByRole('cell', { name: /fabrice guillet/i })).toBeInTheDocument();
        fireEvent.click(getAllByRole('button', { name: /accepter/i })[0]);
        await waitFor(() => {
            expect(mockApi.activePatient).toHaveBeenCalledWith(3);
            expect(queryByRole('cell', { name: /fabrice guillet/i })).not.toBeInTheDocument();
            fireEvent.click(getByRole('tab', { name: /^liste des patients$/i }));
            expect(queryByRole('cell', { name: /fabrice guillet/i })).toBeInTheDocument();
        });
    });

    it('should add patient who has just registered in real time and update badge', async () => {
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
        const socket = new MockSocketIo();
        mockIo.mockReturnValue(socket as any);
        const { findByRole, queryByRole } = render(
            <MemoryRouter initialIndex={0} initialEntries={[routes.orthoPanel.listePatient]}>
                <App />
            </MemoryRouter>,
        );
        fireEvent.click(await findByRole('tab', { name: /liste des patients en attente/i }));
        socket.socketServer.emit(SocketEvent.NEW_PATIENT, {
            id: 10,
            firstname: 'Philippe',
            lastname: 'Martin',
            isActive: false,
            pseudo: 'Philippe Martin',
            phoneNumber: '',
            rdvDuration: 1800,
            email: 'martin-philippe@hotmail.fr',
        } as Patient);
        await waitFor(() => {
            expect(queryByRole('cell', { name: /philippe martin/i })).toBeInTheDocument();
            expect(queryByRole('tab', { name: /liste des patients en attente 3/i })).toBeInTheDocument();
        });
    });

    it('should show new patient badge to unactive list and remove it when activating', async () => {
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
        const { queryByRole, getByRole, getAllByRole } = render(
            <MemoryRouter initialEntries={[routes.orthoPanel.listePatient]}>
                <App />
            </MemoryRouter>,
        );
        await waitFor(() => {
            expect(queryByRole('tab', { name: /liste des patients en attente 2/i })).toBeInTheDocument();
        });
        fireEvent.click(getByRole('tab', { name: /liste des patients en attente/i }));
        fireEvent.click(getAllByRole('button', { name: /accepter/i })[0]);
        await waitFor(() => {
            expect(queryByRole('tab', { name: /liste des patients en attente 1/i })).toBeInTheDocument();
        });
    });

    it('should sort patient list by lastname', async () => {
        const { getAllByRole } = await renderPatientLIst();
        const rows = getAllByRole('row');
        expect(within(rows[1]).queryByRole('cell', { name: /robert flipman/i })).toBeInTheDocument();
        expect(within(rows[2]).queryByRole('cell', { name: /jean valjean/i })).toBeInTheDocument();
    });
});

describe('Add patient dialog', () => {
    beforeEach(async () => {
        mockApi.createPatient.mockImplementation((v) => Promise.resolve({
            ...v, id: 100, isActive: true, rdvDuration: 1800, pseudo: `${v.firstname} ${v.lastname}`,
        }));
    });

    it('should cancel adding patient', async () => {
        const { getByRole, queryByRole } = await renderAddPatientDialog();
        fireEvent.click(getByRole('button', { name: /annuler/i }));
        await waitFor(() => {
            expect(queryByRole('dialog', { name: /ajouter un patient/i })).not.toBeInTheDocument();
        });
    });

    it('Should add a patient', async () => {
        mockApi.getPatients.mockResolvedValue([
            {
                id: 1,
                firstname: 'Robert',
                lastname: 'Zolo',
                isActive: true,
                phoneNumber: '0321548562',
                rdvDuration: 1800,
                email: 'robert@hotmail.fr',
            }]);
        const {
            getByLabelText, getByRole, queryByRole, queryAllByRole,
        } = await renderAddPatientDialog();
        fireEvent.change(getByLabelText(/^nom/i), { target: { value: 'Ninet' } });
        fireEvent.change(getByLabelText(/prénom/i), { target: { value: 'Pierre' } });
        fireEvent.change(getByLabelText(/email/i), { target: { value: 'ninet@hotmail.fr' } });
        fireEvent.change(getByLabelText(/téléphone/i), { target: { value: '0647478525' } });
        fireEvent.click(getByRole('button', { name: /ajouter/i }));
        await waitFor(() => {
            const rows = queryAllByRole('row');
            expect(mockApi.createPatient).toBeCalledWith({
                firstname: 'Pierre', lastname: 'Ninet', email: 'ninet@hotmail.fr', phoneNumber: '0647478525',
            });
            expect(queryByRole('dialog', { name: /ajouter un patient/i })).not.toBeInTheDocument();
            expect(within(rows[1]).queryByRole('cell', { name: /pierre ninet/i })).toBeInTheDocument();
        });
    });

    it('should warn required field', async () => {
        const { getByLabelText, queryAllByText } = await renderAddPatientDialog();
        fireEvent.blur(getByLabelText(/^nom/i));
        fireEvent.blur(getByLabelText(/prénom/i));
        fireEvent.blur(getByLabelText(/email/i));
        fireEvent.blur(getByLabelText(/téléphone/i));
        await waitFor(() => {
            expect(queryAllByText(messages.REQUIRED)).toHaveLength(3);
        });
    });

    it('should warn invalid email', async () => {
        const { getByLabelText, queryByText } = await renderAddPatientDialog();
        fireEvent.change(getByLabelText(/email/i), { target: { value: 'emef' } });
        fireEvent.blur(getByLabelText(/email/i));
        await waitFor(() => {
            expect(queryByText(messages.EMAIL)).toBeInTheDocument();
        });
    });

    it('should show server error', async () => {
        const { getByLabelText, getByRole, queryByText } = await renderAddPatientDialog();
        mockApi.createPatient.mockRejectedValue(mockServError({ msg: 'server error' }));
        fireEvent.change(getByLabelText(/^nom/i), { target: { value: 'Ninet' } });
        fireEvent.change(getByLabelText(/prénom/i), { target: { value: 'Pierre' } });
        fireEvent.change(getByLabelText(/email/i), { target: { value: 'ninet@hotmail.fr' } });
        fireEvent.change(getByLabelText(/téléphone/i), { target: { value: '0647478525' } });
        fireEvent.click(getByRole('button', { name: /ajouter/i }));
        await waitFor(() => {
            expect(queryByText('server error')).toBeInTheDocument();
        });
    });
});

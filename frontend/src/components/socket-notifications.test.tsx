import React from 'react';
import * as api from 'api';
import { mocked } from 'jest-mock';
import { render, MockSocketIo } from 'test-utils';
import io from 'socket.io-client';
import App from 'components/app';
import { fireEvent, waitFor } from '@testing-library/react';
import {
    Patient, RendezVous, CancelledRdvData, SocketEvent,
} from 'types';
import { MemoryRouter } from 'react-router-dom';

jest.mock('api');
jest.mock('socket.io-client');
const mockApi = mocked(api);
const mockIo = mocked(io);

function renderApp() {
    return render(
        <MemoryRouter>
            <App />
        </MemoryRouter>,
    );
}

describe('Socket notifications', () => {
    let socket: MockSocketIo;
    beforeEach(() => {
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
        socket = new MockSocketIo();
        mockIo.mockReturnValue(socket as any);
    });

    it('should not connect to socket if not a doctor', async () => {
        mockApi.getRole.mockResolvedValue({ role: 'Patient' });
        renderApp();
        await waitFor(() => {
            expect(mockIo).not.toHaveBeenCalled();
        });
    });

    it('should disconnect the socket when disconnecting', async () => {
        const { findByRole } = renderApp();
        fireEvent.click(await findByRole('button', { name: /déconnexion/i }));
        await waitFor(() => {
            expect(socket.disconnect).toHaveBeenCalled();
        });
    });

    it('should display new rendez-vous event notification', async () => {
        const { queryByRole, getByRole } = renderApp();
        await waitFor(() => {
            expect(mockIo).toHaveBeenCalled();
        });
        socket.socketServer.emit(
            SocketEvent.NEW_RDV,
            {
                start: new Date(2022, 5, 24, 10, 30).toISOString(),
                end: new Date(2022, 5, 24, 11, 30).toISOString(),
                id: 1,
                comment: 'Patient récurrent',
                patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
                confirm: false,
                takeBy: 'Doctor',
            } as RendezVous,
        );
        await waitFor(() => {
            expect(queryByRole('alertdialog', { name: /nouvelle demande de/i })).toBeInTheDocument();
        });
        fireEvent.click(getByRole('button', { name: /ok/i }));
        await waitFor(() => {
            expect(queryByRole('alertdialog', { name: /nouvelle demande de/i })).not.toBeInTheDocument();
        });
    });

    it('should display cancelled rendez-vous notification', async () => {
        const { queryByRole, getByRole } = renderApp();
        await waitFor(() => {
            expect(mockIo).toHaveBeenCalled();
        });
        socket.socketServer.emit(
            SocketEvent.CANCELLED_RDV,
            {
                start: new Date(2022, 5, 24, 10, 30).toISOString(),
                end: new Date(2022, 5, 24, 11, 30).toISOString(),
                id: 1,
                comment: 'Patient récurrent',
                patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
                confirm: false,
                takeBy: 'Doctor',
                reason: 'Empéchement de dernière minute',
            } as CancelledRdvData,
        );
        await waitFor(() => {
            expect(queryByRole('alertdialog', { name: /annulation de rendez-vous/i })).toBeInTheDocument();
        });
        fireEvent.click(getByRole('button', { name: /ok/i }));
        await waitFor(() => {
            expect(queryByRole('alertdialog', { name: /nouvelle demande de/i })).not.toBeInTheDocument();
        });
    });

    it('should display newed patient registered', async () => {
        const { queryByRole, getByRole } = renderApp();
        await waitFor(() => {
            expect(mockIo).toHaveBeenCalled();
        });
        socket.socketServer.emit(
            SocketEvent.NEW_PATIENT,
            {
                id: 1,
                pseudo: 'Pierre ninet',
                email: 'pierre@hotmail.fr',
                isActive: false,
                lastname: 'Ninet',
                firstname: 'Pierre',
                phoneNumber: '',
                rdvDuration: 1800,
            } as Patient,
        );
        await waitFor(() => {
            expect(queryByRole('alertdialog', { name: /nouveau patient/i })).toBeInTheDocument();
        });
        fireEvent.click(getByRole('button', { name: /ok/i }));
        await waitFor(() => {
            expect(queryByRole('alertdialog', { name: /nouvelle demande de/i })).not.toBeInTheDocument();
        });
    });
});

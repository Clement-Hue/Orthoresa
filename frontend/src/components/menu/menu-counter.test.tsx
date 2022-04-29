import React from 'react';
import { MockSocketIo, render } from 'test-utils';
import { MemoryRouter } from 'react-router-dom';
import App from 'components/app';
import * as api from 'api';
import { mocked } from 'jest-mock';
import { fireEvent, waitFor } from '@testing-library/react';
import { when } from 'jest-when';
import { CancelledRdvData, RendezVous, SocketEvent } from 'types';
import io from 'socket.io-client';

jest.mock('api');
jest.mock('socket.io-client');
const mockApi = mocked(api);
const mockIo = mocked(io);

async function renderMenu() {
    const fixture = render(
        <MemoryRouter>
            <App />
        </MemoryRouter>,
    );
    fireEvent.click(await fixture.findByTestId('MenuIcon'));
    return fixture;
}

describe('Menu counter', () => {
    beforeAll(() => {
        jest.useFakeTimers();
        jest.setSystemTime(new Date(2022, 0, 10));
    });

    beforeEach(() => {
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
    });

    afterAll(() => {
        jest.runOnlyPendingTimers();
        jest.useRealTimers();
    });

    it('should display badge current unactive patient in the menu', async () => {
        when(mockApi.getPatients).calledWith({ isActive: false }).mockReturnValue([
            {
                id: 1,
                firstname: 'Pierre',
                lastname: 'Ninet',
                isActive: false,
                email: 'pierre@hotmail.fr',
                pseudo: 'Pierre Ninet',
                rdvDuration: 1800,
            },
            {
                id: 2,
                firstname: 'Chloé',
                lastname: 'Rami',
                isActive: false,
                email: 'chloe@hotmail.fr',
                pseudo: 'Chloé Rami',
                rdvDuration: 1800,
            },
        ]);
        const { queryByRole } = await renderMenu();
        await waitFor(() => {
            expect(queryByRole('menuitem', { name: /2 liste des patients/i })).toBeInTheDocument();
        });
    });

    it('should display badge new unconfirmed rendez-vous take by the patients', async () => {
        mockApi.getRdvs.mockResolvedValue([
            {
                id: 1,
                start: '2022-01-20T10:30',
                end: '2022-01-20T11:40',
                confirm: true,
                patient: {
                    id: 1,
                    firstname: 'Pierre',
                    lastname: 'Ninet',
                },
                takeBy: 'Patient',
                comment: '',
            },
            {
                id: 2,
                start: '2022-01-20T11:30',
                end: '2022-01-20T12:40',
                confirm: false,
                patient: {
                    id: 1,
                    firstname: 'Pierre',
                    lastname: 'Ninet',
                },
                takeBy: 'Patient',
                comment: '',
            },
            {
                id: 3,
                start: '2022-01-21T11:30',
                end: '2022-01-23T12:40',
                confirm: false,
                patient: {
                    id: 1,
                    firstname: 'Pierre',
                    lastname: 'Ninet',
                },
                takeBy: 'Doctor',
                comment: '',
            },
        ]);
        const { queryByRole } = await renderMenu();
        await waitFor(() => {
            expect(queryByRole('menuitem', { name: /1 agenda/i })).toBeInTheDocument();
        });
    });

    it('should update the badge when a patient take a rendez-vous', async () => {
        const socket = new MockSocketIo();
        mockIo.mockReturnValue(socket as any);
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
        const newRdv: RendezVous = {
            start: new Date(2022, 5, 24, 10, 30).toISOString(),
            end: new Date(2022, 5, 24, 11, 30).toISOString(),
            id: 1,
            comment: 'Patient récurrent',
            patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
            confirm: false,
            takeBy: 'Patient',
        };
        const { queryByRole } = await renderMenu();
        await waitFor(() => expect(mockIo).toHaveBeenCalled());
        socket.socketServer.emit(SocketEvent.NEW_RDV, newRdv);
        await waitFor(() => {
            expect(queryByRole('menuitem', { name: /1 agenda/i })).toBeInTheDocument();
        });
    });

    it('should update the badge when a patient cancel a new rendez-vous', async () => {
        const socket = new MockSocketIo();
        mockIo.mockReturnValue(socket as any);
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
        const rdvList: CancelledRdvData[] = [{
            start: new Date(2022, 5, 24, 10, 30).toISOString(),
            end: new Date(2022, 5, 24, 11, 30).toISOString(),
            id: 10,
            comment: 'Patient récurrent',
            patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
            confirm: false,
            takeBy: 'Patient',
            reason: 'empéchement',
        }, {
            start: new Date(2022, 5, 25, 10, 30).toISOString(),
            end: new Date(2022, 5, 25, 11, 30).toISOString(),
            id: 11,
            comment: '',
            patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
            confirm: false,
            takeBy: 'Patient',
            reason: 'vacance',
        }];
        mockApi.getRdvs.mockResolvedValue(rdvList);
        const { queryByRole } = await renderMenu();
        await waitFor(() => expect(mockIo).toHaveBeenCalled());
        socket.socketServer.emit(SocketEvent.CANCELLED_RDV, rdvList[0]);
        await waitFor(() => {
            expect(queryByRole('menuitem', { name: /1 agenda/i })).toBeInTheDocument();
        });
    });
});

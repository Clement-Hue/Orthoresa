import React from 'react';
import { render } from 'test-utils';
import { MemoryRouter } from 'react-router-dom';
import App from 'components/app';
import * as api from 'api';
import { mocked } from 'jest-mock';
import { fireEvent, waitFor } from '@testing-library/react';

jest.mock('api');
jest.mock('socket.io-client');
const mockApi = mocked(api);

describe('Patient counter', () => {
    it('should display current unactive patient in the menu', async () => {
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
        mockApi.getPatients.mockImplementation(({ isActive } = {}) => (!isActive ? Promise.resolve([
            {
                id: 1,
                firstname: 'Pierre',
                lastname: 'Ninet',
                isActive: true,
                email: 'pierre@hotmail.fr',
                pseudo: 'Pierre Ninet',
                rdvDuration: 1800,
            },
            {
                id: 2,
                firstname: 'Chloé',
                lastname: 'Rami',
                isActive: true,
                email: 'chloe@hotmail.fr',
                pseudo: 'Chloé Rami',
                rdvDuration: 1800,
            },
        ]) : Promise.resolve([])));
        const { findByTestId, queryByRole } = render(
            <MemoryRouter>
                <App />
            </MemoryRouter>,
        );
        fireEvent.click(await findByTestId('MenuIcon'));
        await waitFor(() => {
            expect(queryByRole('menuitem', { name: /2 liste des patients/i })).toBeInTheDocument();
        });
    });
});

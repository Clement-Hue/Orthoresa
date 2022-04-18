import React from 'react';
import { render } from 'test-utils';
import { Router } from 'react-router-dom';
import App from 'components/app';
import routes from 'routes';
import * as api from 'api';
import { mocked } from 'jest-mock';
import { createMemoryHistory } from 'history';
import { waitFor } from '@testing-library/react';

jest.mock('api');
jest.mock('socket.io-client');
const mockApi = mocked(api);

describe('Home page', () => {
    it('should redirect to agenda when a doctor arrive on home page or login', async () => {
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
        const history = createMemoryHistory({ initialEntries: [routes.home] });
        render(
            <Router navigator={history} location="/">
                <App />
            </Router>,
        );
        await waitFor(() => {
            expect(history.location.pathname).toEqual(routes.orthoPanel.agenda);
        });
    });

    it('should redirect to agenda when a patient arrive on home page or login', async () => {
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Patient' });
        const history = createMemoryHistory({ initialEntries: [routes.home] });
        render(
            <Router navigator={history} location="/">
                <App />
            </Router>,
        );
        await waitFor(() => {
            expect(history.location.pathname).toEqual(routes.rendezVous);
        });
    });
});

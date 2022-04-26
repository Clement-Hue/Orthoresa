import React from 'react';
import { render } from 'test-utils';
import { Route, Router, Routes } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import PatientInformationPage from 'components/doctor-panel/patient-list/patient-information-page';
import { fireEvent, waitFor } from '@testing-library/react';
import routes from 'routes';
import { mocked } from 'jest-mock';
import * as api from 'api';
import { when } from 'jest-when';

jest.mock('api');
const mockApi = mocked(api);

function renderPage({
    history = createMemoryHistory(),
} = {}) {
    return render(
        <Router location="/1" navigator={history}>
            <Routes>
                <Route path="/:patientId" element={<PatientInformationPage />} />
            </Routes>
        </Router>,
    );
}

describe('Patient information page', () => {
    beforeEach(() => {
        when(mockApi.getPatient).calledWith(1).mockReturnValue({
            id: 1,
            firstname: 'Pierre',
            lastname: 'Ninet',
            rdvDuration: 1800,
            isActive: true,
            email: 'ninet@hotmail.fr',
            phoneNumber: '0647852545',
        });
    });

    it('should get back to patient list', () => {
        const history = createMemoryHistory();
        const { getByRole } = renderPage({ history });
        fireEvent.click(getByRole('link', { name: /liste des patients/i }));
        expect(history.location.pathname).toEqual(routes.orthoPanel.listePatient);
    });

    it('should display user information', async () => {
        const { getByLabelText } = renderPage();
        await waitFor(() => {
            expect(getByLabelText(/adresse email/i))
                .toHaveTextContent('ninet@hotmail.fr');
            expect(getByLabelText(/^prénom/i))
                .toHaveTextContent(/pierre/i);
            expect(getByLabelText(/^nom/i))
                .toHaveTextContent(/ninet/i);
            expect(getByLabelText(/numéro de téléphone/i))
                .toHaveTextContent(/0647852545/i);
        });
    });
});

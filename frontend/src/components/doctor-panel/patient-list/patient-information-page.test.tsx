import React from 'react';
import { render } from 'test-utils';
import { Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import PatientInformationPage from 'components/doctor-panel/patient-list/patient-information-page';
import { fireEvent } from '@testing-library/react';
import routes from 'routes';

function renderPage({ history = createMemoryHistory() } = {}) {
    return render(
        <Router location="/" navigator={history}>
            <PatientInformationPage />
        </Router>,
    );
}

describe('Patient information page', () => {
    it('should get back to patient list', () => {
        const history = createMemoryHistory();
        const { getByRole } = renderPage({ history });
        fireEvent.click(getByRole('link', { name: /liste des patients/i }));
        expect(history.location.pathname).toEqual(routes.orthoPanel.listePatient);
    });
});

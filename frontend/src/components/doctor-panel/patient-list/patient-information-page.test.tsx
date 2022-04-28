import React from 'react';
import { mockServError, render } from 'test-utils';
import { Route, Router, Routes } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import PatientInformationPage from 'components/doctor-panel/patient-list/patient-information-page';
import { fireEvent, waitFor, within } from '@testing-library/react';
import routes from 'routes';
import { mocked } from 'jest-mock';
import * as api from 'api';
import { when } from 'jest-when';
import { Patient } from 'types';

jest.mock('api');
const mockApi = mocked(api);

async function renderPage({
    history = createMemoryHistory(),
} = {}) {
    const fixture = render(
        <Router location="/1" navigator={history}>
            <Routes>
                <Route path="/:patientId" element={<PatientInformationPage />} />
            </Routes>
        </Router>,
    );
    await fixture.findByLabelText(/adresse email/i);
    return fixture;
}

describe('Patient information page', () => {
    let patient: Patient;
    beforeEach(() => {
        patient = {
            id: 1,
            firstname: 'Pierre',
            lastname: 'Ninet',
            rdvDuration: 1800,
            isActive: true,
            email: 'ninet@hotmail.fr',
            phoneNumber: '0647852545',
        };
        when(mockApi.getPatient).calledWith(1).mockReturnValue(patient);
        mockApi.updatePatient.mockImplementation(async (_id, data) => ({
            ...patient, ...data,
        }));
    });

    it('should get back to patient list', async () => {
        const history = createMemoryHistory();
        const { getByRole } = await renderPage({ history });
        fireEvent.click(getByRole('link', { name: /liste des patients/i }));
        expect(history.location.pathname).toEqual(routes.orthoPanel.listePatient);
    });

    it('should display user information', async () => {
        const { getByLabelText } = await renderPage();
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

    it.each([
        ['prénom', 'firstname', 'Roger'],
        ['nom', 'lastname', 'Riou'],
    ])('should edit the %s of the patient', async (field, attr, value) => {
        const { getByLabelText, queryByRole } = await renderPage();
        const firstnameField = within(getByLabelText(new RegExp(`^${field}`, 'i')));
        fireEvent.click(
            firstnameField.getByRole('button', { name: /éditer/i }),
        );
        fireEvent.change(firstnameField.getByRole('textbox'), { target: { value } });
        fireEvent.click(
            firstnameField.getByRole('button', { name: /valider/i }),
        );
        await waitFor(() => {
            expect(mockApi.updatePatient).toHaveBeenCalledWith(1, {
                rdvDuration: patient.rdvDuration,
                lastname: patient.lastname,
                firstname: patient.firstname,
                [attr]: value,
            });
            expect(getByLabelText(new RegExp(`^${field}`, 'i'))).toHaveTextContent(value);
            expect(queryByRole('alert', { name: 'success' })).toBeInTheDocument();
        });
    });

    it.each([
        ['prénom', 'firstname', 'Roger'],
        ['nom', 'lastname', 'Riou'],
    ])('should cancel the edit of the %s', async (field, attr, value) => {
        const { getByLabelText } = await renderPage();
        const firstnameField = within(getByLabelText(new RegExp(`^${field}`, 'i')));
        fireEvent.click(
            firstnameField.getByRole('button', { name: /éditer/i }),
        );
        fireEvent.change(firstnameField.getByRole('textbox'), { target: { value } });
        fireEvent.click(
            firstnameField.getByRole('button', { name: /annuler/i }),
        );
        await waitFor(() => {
            expect(mockApi.updatePatient).not.toHaveBeenCalled();
            expect(getByLabelText(new RegExp(`^${field}`, 'i')))
                .toHaveTextContent(patient[attr as keyof Patient] as string);
        });
    });

    it.each([
        ['prénom', 'firstname', 'Roger'],
        ['nom', 'lastname', 'Riou'],
    ])('should handle server error of the %s', async (field, attr, value) => {
        const { getByLabelText, queryByRole } = await renderPage();
        mockApi.updatePatient.mockRejectedValue(mockServError({ msg: 'server error' }));
        const firstnameField = within(getByLabelText(new RegExp(`^${field}`, 'i')));
        fireEvent.click(
            firstnameField.getByRole('button', { name: /éditer/i }),
        );
        fireEvent.change(firstnameField.getByRole('textbox'), { target: { value } });
        fireEvent.click(
            firstnameField.getByRole('button', { name: /valider/i }),
        );
        await waitFor(() => {
            expect(mockApi.updatePatient).toHaveBeenCalled();
            expect(getByLabelText(new RegExp(`^${field}`, 'i')))
                .toHaveTextContent(patient[attr as keyof Patient] as string);
            const alert = queryByRole('alert', { name: 'error' });
            expect(alert).toBeInTheDocument();
            expect(alert).toHaveTextContent('server error');
        });
    });
});

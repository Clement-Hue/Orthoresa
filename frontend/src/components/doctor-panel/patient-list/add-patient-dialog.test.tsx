import React from 'react';
import { render } from 'test-utils';
import { fireEvent, RenderResult, waitFor } from '@testing-library/react';
import * as api from 'api';
import { mocked } from 'jest-mock';
import { messages } from 'utils';
import ListPatientPage from './ListPatientPage';

jest.mock('api');
const mockApi = mocked(api);

describe('List patient page', () => {
    let fixture: RenderResult;
    beforeEach(() => {
        fixture = render(
            <ListPatientPage />,
        );
    });

    describe('Add patient', () => {
        beforeEach(async () => {
            const { getByLabelText, queryByRole } = fixture;
            mockApi.createPatient.mockImplementation((v) => Promise.resolve({
                ...v, id: 1, isActive: true, rdvDuration: 1800, pseudo: `${v.firstname} ${v.lastname}`,
            }));
            fireEvent.click(getByLabelText(/ajouter un patient/i));
            await waitFor(() => {
                queryByRole('dialog', { name: /ajouter un patient/i });
            });
        });

        it('Should add a patient', async () => {
            const { getByLabelText, getByRole, queryByRole } = fixture;
            fireEvent.change(getByLabelText(/^nom/i), { target: { value: 'Ninet' } });
            fireEvent.change(getByLabelText(/prénom/i), { target: { value: 'Pierre' } });
            fireEvent.change(getByLabelText(/email/i), { target: { value: 'ninet@hotmail.fr' } });
            fireEvent.change(getByLabelText(/téléphone/i), { target: { value: '0647478525' } });
            fireEvent.click(getByRole('button', { name: /ajouter/i }));
            await waitFor(() => {
                expect(mockApi.createPatient).toBeCalledWith({
                    firstname: 'Pierre', lastname: 'Ninet', email: 'ninet@hotmail.fr', phoneNumber: '0647478525',
                });
                expect(queryByRole('dialog', { name: /ajouter un patient/i })).not.toBeInTheDocument();
                expect(queryByRole('cell', { name: /pierre ninet/i })).toBeInTheDocument();
            });
        });

        it('should warn required field', async () => {
            const { getByLabelText, queryAllByText } = fixture;
            fireEvent.blur(getByLabelText(/^nom/i));
            fireEvent.blur(getByLabelText(/prénom/i));
            fireEvent.blur(getByLabelText(/email/i));
            fireEvent.blur(getByLabelText(/téléphone/i));
            await waitFor(() => {
                expect(queryAllByText(messages.REQUIRED)).toHaveLength(3);
            });
        });

        it('should warn invalid email', async () => {
            const { getByLabelText, queryByText } = fixture;
            fireEvent.change(getByLabelText(/email/i), { target: { value: 'emef' } });
            fireEvent.blur(getByLabelText(/email/i));
            await waitFor(() => {
                expect(queryByText(messages.EMAIL)).toBeInTheDocument();
            });
        });
    });
});

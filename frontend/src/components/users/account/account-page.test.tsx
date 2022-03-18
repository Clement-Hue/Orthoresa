import React from 'react';
import {
    within, RenderResult, screen, waitFor, fireEvent,
} from '@testing-library/react';
import { Router } from 'react-router-dom';
import { mockServError, renderWithStore } from 'test-utils';
import { mocked } from 'ts-jest/utils';
import { createMemoryHistory, MemoryHistory } from 'history';
import ComptePage from './account-page';
import * as api from '#api';
import { RegistrationData } from '#types';
import routes from '#components/Routes';
import { messages } from '#utils/validations';
import { AlertSnackbarProvder } from '#components/share/alert-snackbar';

jest.mock('#api');
const mockApi = mocked(api);

describe('test account page', () => {
    let data: RegistrationData;
    let fixture: RenderResult;
    let history!: MemoryHistory<unknown>;

    const loadingUserData = () => waitFor(() => {
        expect(fixture.queryByText(data.lastname!)).toBeInTheDocument();
        expect(fixture.queryByText(data.firstname!)).toBeInTheDocument();
        expect(fixture.queryByText(data.email!)).toBeInTheDocument();
        expect(fixture.queryByText(data.phoneNumber!)).toBeInTheDocument();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    beforeEach(async () => {
        data = {
            lastname: 'Houl',
            email: 'pierre@hotmail.fr',
            firstname: 'Pierre',
            phoneNumber: '0647524585',
        };
        history = createMemoryHistory({ initialEntries: [routes.account] });
        mockApi.getUserInfo.mockResolvedValue({ ...data, isActive: true, id: 1 });
        mockApi.updateUser.mockImplementation((args) => Promise.resolve(
            { ...args, isActive: true, id: 1 },
        ));
        fixture = renderWithStore(
            <Router history={history}>
                <AlertSnackbarProvder>
                    <ComptePage />
                </AlertSnackbarProvder>
            </Router>,
        );
        await loadingUserData();
    });

    describe('Personal information', () => {
        function editField(label: string, dataAttr: keyof typeof data, value: string) {
            const row = fixture.getByRole('row', {
                name: new RegExp(`${label} ${data[dataAttr]}`, 'i'),
            });
            const editButton = within(row).getByRole('button', { name: /edit/i });
            fireEvent.click(editButton);
            const textBox = within(row).getByRole('textbox') as HTMLInputElement;
            expect(textBox.value).toEqual(data[dataAttr]);
            fireEvent.change(textBox, { target: { value } });
            expect(textBox.value).toEqual(value);
            return row;
        }

        it.each([
            ['nom', 'lastname', 'Riou'],
            ['prénom', 'firstname', 'Paul'],
            ['adresse email', 'email', 'paul@hotmail.fr'],
            ['numéro de téléphone', 'phoneNumber', '0647852162'],
        ])('should edit the %s', async (label, attr, value) => {
            const dataAttr = attr as keyof RegistrationData;
            const row = await editField(label, dataAttr, value);
            const validateButton = within(row).getByRole('button', {
                name: /validate/i,
            });
            fireEvent.click(validateButton);
            expect(within(row).getByRole('textbox')).toBeDisabled();
            await waitFor(() => {
                expect(within(row).queryByText(value)).toBeInTheDocument();
                expect(screen.queryByRole('alert', {
                    name: 'success',
                })).toBeInTheDocument();
            });
            expect(within(row).queryByRole('textbox')).not.toBeInTheDocument();
            expect(mockApi.updateUser).toHaveBeenCalledWith({
                ...data, [dataAttr]: value, isActive: true, id: 1,
            });
        });

        it.each([
            ['nom', 'lastname', 'Riou'],
            ['prénom', 'firstname', 'Paul'],
            ['adresse email', 'email', 'paul@hotmail.fr'],
            ['numéro de téléphone', 'phoneNumber', '0647852162'],
        ])('should validate when pressing enter', async (label, attr, value) => {
            const dataAttr = attr as keyof RegistrationData;
            const row = await editField(label, dataAttr, value);
            const textbox = within(row).getByRole('textbox');
            fireEvent.keyPress(textbox, { key: 'Enter', code: 'Enter', charCode: 13 });
            expect(within(row).getByRole('textbox')).toBeDisabled();
            await waitFor(() => {
                expect(within(row).queryByRole('textbox')).not.toBeInTheDocument();
            });
            expect(mockApi.updateUser).toHaveBeenCalledWith({
                ...data, [dataAttr]: value, isActive: true, id: 1,
            });
        });

        it.each([
            ['nom', 'lastname', 'Riou'],
            ['prénom', 'firstname', 'Paul'],
            ['adresse email', 'email', 'paul@hotmail.fr'],
            ['numéro de téléphone', 'phoneNumber', '0647852162'],
        ])('should show server error of %s', async (label, attr, value) => {
            const dataAttr = attr as keyof RegistrationData;
            const row = await editField(label, dataAttr, value);
            mockApi.updateUser.mockRejectedValueOnce(mockServError({ msg: `${label} invalid`, field: attr }));
            const validateButton = within(row).getByRole('button', {
                name: /validate/i,
            });
            fireEvent.click(validateButton);
            await waitFor(() => {
                expect(within(row).queryByText(data[dataAttr]!)).toBeInTheDocument();
                const alert = screen.queryByRole('alert', {
                    name: 'error',
                });
                expect(alert).toBeInTheDocument();
                expect(alert).toHaveTextContent(`${label} invalid`);
            });
            expect(within(row).queryByRole('textbox')).not.toBeInTheDocument();
            expect(mockApi.updateUser).toHaveBeenCalledWith({
                ...data, [dataAttr]: value, isActive: true, id: 1,
            });
        });

        it.each([
            ['nom', 'lastname'],
            ['prénom', 'firstname'],
            ['adresse email', 'email'],
            ['numéro de téléphone', 'phoneNumber'],
        ])('should reset the value if the field %s is validated empty', async (label, attr) => {
            const dataAttr = attr as keyof RegistrationData;
            const row = editField(label, dataAttr, '');
            const validateButton = within(row).getByRole('button', {
                name: /validate/i,
            });
            fireEvent.click(validateButton);
            expect(within(row).queryByText(data[dataAttr]!)).toBeInTheDocument();
            expect(within(row).queryByRole('textbox')).not.toBeInTheDocument();
            expect(mockApi.updateUser).not.toHaveBeenCalled();
        });

        it.each([
            ['nom', 'lastname', 'Riou'],
            ['prénom', 'firstname', 'Paul'],
            ['adresse email', 'email', 'paul@hotmail.fr'],
            ['numéro de téléphone', 'phoneNumber', '0647852162'],
        ])('should cancel the edition of %s and reset the textbox', (label, attr, value) => {
            const dataAttr = attr as keyof RegistrationData;
            const row = editField(label, dataAttr, value);
            const cancelButton = within(row).getByRole('button', {
                name: /cancel/i,
            });
            fireEvent.click(cancelButton);
            expect(within(row).queryByRole('textbox')).not.toBeInTheDocument();
            expect(within(row).queryByText(data[dataAttr]!)).toBeInTheDocument();
            expect(mockApi.updateUser).not.toHaveBeenCalled();
            const editButton = within(row).getByRole('button', { name: /edit/i });
            fireEvent.click(editButton);
            const textBox = within(row).getByRole('textbox') as HTMLInputElement;
            expect(textBox.value).toEqual(data[dataAttr]); // ensure that when cancelling the
            // textbox take the init value when re-editing
        });
    });

    describe('delete account', () => {
        const confirmDialog = () => fixture.queryByRole('dialog', {
            name: /êtes-vous sûr/i,
        });

        beforeEach(() => {
            const deleteButton = fixture.getByRole('button', {
                name: /supprimer mon compte/i,
            });
            fireEvent.click(deleteButton);
        });

        it('should confirm disalog be displayed', () => {
            expect(confirmDialog()).toBeInTheDocument();
        });

        it('should delete account', async () => {
            const validateButton = fixture.getByRole('button', {
                name: /supprimer mon compte/i,
            });
            fireEvent.click(validateButton);
            expect(mockApi.deleteAccount).toHaveBeenCalled();
            await waitFor(() => {
                expect(history.location.pathname).toEqual(routes.home);
                expect(localStorage.clear).toHaveBeenCalled();
            });
        });

        it('should cancel the deletion', async () => {
            const cancelButton = fixture.getByRole('button', {
                name: /annuler/i,
            });
            fireEvent.click(cancelButton);
            expect(mockApi.deleteAccount).not.toHaveBeenCalled();
            await waitFor(() => {
                expect(confirmDialog()).not.toBeInTheDocument();
            });
        });
    });

    describe('change password', () => {
        const CURRENT_PASSWORD_LABEL = /mot de passe actuel/i;
        const NEW_PASSWORD_LABEL = /^nouveau mot de passe/i;
        const CONFIRM_PASSWORD_LABEL = /confirmez votre nouveau mot de passe/i;
        beforeEach(() => {
            fireEvent.click(
                fixture.getByRole('tab', {
                    name: /changer de mot de passe/i,
                }),
            );
        });

        it('should change the password and reset form', async () => {
            const {
                getByLabelText, getByRole, queryByRole,
            } = fixture;
            const oldPassword = 'mypassword';
            const newPassword = 'new-password';
            expect(queryByRole('alert', { name: 'success' })).not.toBeInTheDocument();
            fireEvent.change(
                getByLabelText(CURRENT_PASSWORD_LABEL),
                { target: { value: oldPassword } },
            );
            expect(getByLabelText(CURRENT_PASSWORD_LABEL)).toHaveValue(oldPassword);
            fireEvent.change(
                getByLabelText(NEW_PASSWORD_LABEL),
                { target: { value: newPassword } },
            );
            expect(getByLabelText(NEW_PASSWORD_LABEL)).toHaveValue(newPassword);
            fireEvent.change(
                getByLabelText(CONFIRM_PASSWORD_LABEL),
                { target: { value: newPassword } },
            );
            expect(getByLabelText(NEW_PASSWORD_LABEL)).toHaveValue(newPassword);
            fireEvent.click(getByRole('button', { name: /enregistrer/i }));
            await waitFor(() => {
                expect(mockApi.changePassword).toHaveBeenCalledWith(
                    { oldPassword, password: newPassword },
                );
                expect(getByLabelText(CURRENT_PASSWORD_LABEL)).toHaveValue('');
                expect(getByLabelText(NEW_PASSWORD_LABEL)).toHaveValue('');
                expect(getByLabelText(CONFIRM_PASSWORD_LABEL)).toHaveValue('');
                expect(queryByRole('alert', { name: 'success' })).toBeInTheDocument();
            });
        });

        it('should warn field are required', async () => {
            const {
                getByRole, getByLabelText, getAllByText, findAllByText,
            } = fixture;
            expect(getByLabelText(CURRENT_PASSWORD_LABEL)).toBeRequired();
            expect(getByLabelText(NEW_PASSWORD_LABEL)).toBeRequired();
            expect(getByLabelText(CONFIRM_PASSWORD_LABEL)).toBeRequired();
            getByLabelText(CURRENT_PASSWORD_LABEL).focus();
            getByLabelText(NEW_PASSWORD_LABEL).focus();
            expect(await findAllByText(messages.REQUIRED)).toHaveLength(1);
            fireEvent.click(getByRole('button', { name: /enregistrer/i }));
            await waitFor(() => {
                expect(getByLabelText(CURRENT_PASSWORD_LABEL)).toBeInvalid();
                expect(getByLabelText(NEW_PASSWORD_LABEL)).toBeInvalid();
                expect(getByLabelText(CONFIRM_PASSWORD_LABEL)).toBeInvalid();
                expect(getAllByText(messages.REQUIRED)).toHaveLength(3);
            });
        });

        it("should warn confirm password and password don't match ", async () => {
            const { getByLabelText, queryByText, getByRole } = fixture;
            expect(queryByText(messages.PASSWORD_MISMATCH)).not.toBeInTheDocument();
            fireEvent.change(
                getByLabelText(NEW_PASSWORD_LABEL),
                { target: { value: 'pass' } },
            );
            fireEvent.change(
                getByLabelText(CONFIRM_PASSWORD_LABEL),
                { target: { value: 'password' } },
            );
            fireEvent.click(getByRole('button', { name: /enregistrer/i }));
            await waitFor(() => {
                expect(getByLabelText(CONFIRM_PASSWORD_LABEL)).toBeInvalid();
                expect(queryByText(messages.PASSWORD_MISMATCH)).toBeInTheDocument();
            });
        });

        it('should show server error', async () => {
            const {
                getByLabelText, queryByRole, queryByText, getByRole,
            } = fixture;
            mockApi.changePassword.mockRejectedValueOnce(mockServError({ msg: 'invalid password', field: 'password' }));
            const oldPassword = 'mypassword';
            const newPassword = 'new-password';
            fireEvent.change(
                getByLabelText(CURRENT_PASSWORD_LABEL),
                { target: { value: oldPassword } },
            );
            fireEvent.change(
                getByLabelText(NEW_PASSWORD_LABEL),
                { target: { value: newPassword } },
            );
            fireEvent.change(
                getByLabelText(CONFIRM_PASSWORD_LABEL),
                { target: { value: newPassword } },
            );
            fireEvent.click(getByRole('button', { name: /enregistrer/i }));
            await waitFor(() => {
                expect(queryByRole('alert', { name: 'success' })).not.toBeInTheDocument();
                expect(getByLabelText(NEW_PASSWORD_LABEL)).toBeInvalid();
                expect(queryByText(/invalid password/i)).toBeInTheDocument();
            });
        });
    });
});

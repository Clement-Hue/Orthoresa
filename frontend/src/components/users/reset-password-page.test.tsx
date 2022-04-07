import React from 'react';
import { mockServError, render } from 'test-utils';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ResetPasswordPage from 'components/users/reset-password-page';
import { fireEvent, waitFor } from '@testing-library/react';
import { mocked } from 'jest-mock';
import * as api from 'api';
import routes from 'routes';
import { messages } from 'utils';

jest.mock('api');
const mockApi = mocked(api);

function renderPage(token = 'my-token') {
    return render(
        <MemoryRouter initialEntries={[`/reset-password/${token}`]}>
            <Routes>
                <Route path={routes.resetPassword} element={<ResetPasswordPage />} />
            </Routes>
        </MemoryRouter>,
    );
}

describe('Reset password page', () => {
    it('should reset the password and show success message', async () => {
        const { getByLabelText, getByRole, queryByText } = renderPage();
        fireEvent.change(getByLabelText(/^nouveau mot de passe/i), { target: { value: 'password' } });
        fireEvent.change(getByLabelText(/confirmez votre nouveau/i), {
            target: { value: 'password' },
        });
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            expect(mockApi.resetPassword).toHaveBeenCalledWith({
                token: 'my-token', password: 'password',
            });
            expect(queryByText(/votre mot de passe a bien été changé/i)).toBeInTheDocument();
        });
    });

    it('should warn required fields', async () => {
        const { getByLabelText, queryAllByText } = renderPage();
        fireEvent.blur(getByLabelText(/^nouveau mot de passe/i));
        fireEvent.blur(getByLabelText(/confirmez votre nouveau/i));
        await waitFor(() => {
            expect(queryAllByText(messages.REQUIRED)).toHaveLength(2);
        });
    });

    it("should warn password don't match", async () => {
        const { getByLabelText, getByRole, queryByText } = renderPage();
        expect(queryByText(messages.PASSWORD_MISMATCH)).not.toBeInTheDocument();
        fireEvent.change(getByLabelText(/^nouveau mot de passe/i), { target: { value: 'password' } });
        fireEvent.change(getByLabelText(/confirmez votre nouveau/i), {
            target: { value: 'pass' },
        });
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            expect(queryByText(messages.PASSWORD_MISMATCH)).toBeInTheDocument();
        });
    });

    it('should show server error', async () => {
        const { getByRole, queryByText, getByLabelText } = renderPage();
        mockApi.resetPassword.mockRejectedValue(mockServError({ msg: 'server error' }));
        fireEvent.change(getByLabelText(/^nouveau mot de passe/i), { target: { value: 'password' } });
        fireEvent.change(getByLabelText(/confirmez votre nouveau/i), {
            target: { value: 'password' },
        });
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            expect(queryByText(/server error/i)).toBeInTheDocument();
        });
    });
});

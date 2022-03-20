import React from 'react';
import {
    fireEvent, RenderResult, waitFor,
} from '@testing-library/react';
import { Router } from 'react-router-dom';
import { mockServError, renderWithStore } from 'test-utils';
import { createMemoryHistory, MemoryHistory } from 'history';
import { mocked } from 'jest-mock';
import * as api from 'api';
import routes from 'routes';
import { ConnexionContainer } from 'components/users';
import { messages } from 'utils';
import { UserType } from '../../../types';

const EMAIL_LABEL = /adresse email/i;
const PASSWORD_LABEL = /^mot de passe \*$/i;
const CONNEXION = /connexion/i;
const RESET_EMAIL_LABEL = /veuillez saisir votre adresse email/i;

jest.mock('api');
jest.mock('utils/websocket');
const mockApi = mocked(api);

describe('connexion', () => {
    let fixture: RenderResult;
    let history: MemoryHistory;

    afterEach(() => {
        jest.clearAllMocks();
    });

    beforeEach(() => {
        history = createMemoryHistory();
        fixture = renderWithStore(
            <Router history={history}>
                <ConnexionContainer />
            </Router>,
        );
        fireEvent.click(
            fixture.getByRole('button', { name: /connexion/i }),
        );
    });

    it('should have connexion tab', () => {
        const { queryByRole } = fixture;
        expect(queryByRole('tablist', { name: /connexion tab/i })).toBeInTheDocument();
    });

    it('should the connexion dialog be displayed', () => {
        const { queryByRole } = fixture;
        expect(queryByRole('dialog')).toBeInTheDocument();
    });

    it.each([
        ['patient', routes.rendezVous, 'Patient' as UserType],
        ['doctor', routes.orthoPanel.agenda, 'Doctor' as UserType],
    ])('should connect the %s', async (user, route, role: UserType) => {
        const { getByLabelText, getByRole } = fixture;
        mockApi.login.mockResolvedValue({ access: 'access', refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role });
        fireEvent.change(
            getByLabelText(EMAIL_LABEL),
            { target: { value: 'pierre@hotmail.fr' } },
        );
        fireEvent.change(
            getByLabelText(PASSWORD_LABEL),
            { target: { value: 'password' } },
        );
        expect(getByLabelText(PASSWORD_LABEL)).toHaveValue('password');
        expect(getByLabelText(EMAIL_LABEL)).toHaveValue('pierre@hotmail.fr');
        await waitFor(() => {
            expect(getByRole('button', { name: CONNEXION })).toBeEnabled();
        });
        fireEvent.click(
            getByRole('button', { name: CONNEXION }),
        );
        await waitFor(() => {
            expect(mockApi.login).toHaveBeenCalled();
            expect(history.location.pathname).toEqual(route);
        });
    });

    it('should warn required fields', async () => {
        const { getByRole, getByLabelText, getAllByText } = fixture;
        expect(getByLabelText(EMAIL_LABEL)).toBeRequired();
        expect(getByLabelText(PASSWORD_LABEL)).toBeRequired();
        fireEvent.click(
            getByRole('button', { name: CONNEXION }),
        );
        await waitFor(() => {
            expect(getByLabelText(EMAIL_LABEL)).toBeInvalid();
            expect(getByLabelText(PASSWORD_LABEL)).toBeInvalid();
            expect(getAllByText(messages.REQUIRED)).toHaveLength(2);
        });
    });

    it('should show server error', async () => {
        const { getByLabelText, getByRole, queryByText } = fixture;
        mockApi.login.mockRejectedValueOnce(mockServError({ field: 'email', msg: 'invalid email' }, { msg: 'Account unable' }));
        fireEvent.change(
            getByLabelText(EMAIL_LABEL),
            { target: { value: 'pierre@hotmail.fr' } },
        );
        fireEvent.change(
            getByLabelText(PASSWORD_LABEL),
            { target: { value: 'password' } },
        );
        fireEvent.click(
            getByRole('button', { name: CONNEXION }),
        );
        await waitFor(() => {
            expect(getByLabelText(EMAIL_LABEL)).toBeInvalid();
            expect(queryByText('invalid email')).toBeInTheDocument();
            expect(queryByText('Account unable')).toBeInTheDocument();
        });
    });

    it('should warn invalid email', async () => {
        const { getByLabelText, getByRole, queryByText } = fixture;
        fireEvent.change(
            getByLabelText(EMAIL_LABEL),
            { target: { value: 'pierreil.fr' } },
        );
        fireEvent.change(
            getByLabelText(PASSWORD_LABEL),
            { target: { value: 'password' } },
        );
        fireEvent.click(
            getByRole('button', { name: CONNEXION }),
        );
        await waitFor(() => {
            expect(getByLabelText(EMAIL_LABEL)).toBeInvalid();
            expect(queryByText(messages.EMAIL)).toBeInTheDocument();
        });
    });

    describe('reset password', () => {
        beforeEach(() => {
            fireEvent.click(
                fixture.getByLabelText(/mot de passe oublié/i),
            );
        });

        it('should not have connexion tab', () => {
            const { queryByRole } = fixture;
            expect(queryByRole('tablist', { name: /connexion tab/i })).not.toBeInTheDocument();
        });

        it('should reset password and close dialog', async () => {
            const {
                getByLabelText, queryByLabelText, getByRole, queryByText, queryByRole,
            } = fixture;
            expect(queryByLabelText(RESET_EMAIL_LABEL)).toBeInTheDocument();
            fireEvent.change(
                getByLabelText(RESET_EMAIL_LABEL),
                { target: { value: 'pierre@hotmail.fr' } },
            );
            fireEvent.click(
                getByRole('button', { name: /envoyer/i }),
            );
            await waitFor(() => {
                expect(queryByText(/Un email a été envoyé/i)).toBeInTheDocument();
            });
            fireEvent.click(
                getByRole('button', { name: /fermer/i }),
            );
            await waitFor(() => {
                expect(queryByRole('dialog')).not.toBeInTheDocument();
            });
        });

        it('should warn required email', async () => {
            const {
                getByRole, queryByText, getByLabelText,
            } = fixture;
            expect(getByLabelText(RESET_EMAIL_LABEL)).toBeRequired();
            fireEvent.click(
                getByRole('button', { name: /envoyer/i }),
            );
            await waitFor(() => {
                expect(getByLabelText(RESET_EMAIL_LABEL)).toBeInvalid();
                expect(queryByText(messages.REQUIRED)).toBeInTheDocument();
            });
        });

        it('should warn invalid email', async () => {
            const {
                getByLabelText, getByRole, queryByText,
            } = fixture;
            fireEvent.change(
                getByLabelText(RESET_EMAIL_LABEL),
                { target: { value: 'pierreail.fr' } },
            );
            fireEvent.click(
                getByRole('button', { name: /envoyer/i }),
            );
            await waitFor(() => {
                expect(getByLabelText(RESET_EMAIL_LABEL)).toBeInvalid();
                expect(queryByText(messages.EMAIL)).toBeInTheDocument();
            });
        });
    });

    it('should show login dialog after closing by clicking outside', async () => {
        const {
            getByLabelText, queryByRole, getByRole,
        } = fixture;
        fireEvent.click(
            getByLabelText(/mot de passe oublié/i),
        );
        const element = getByRole('dialog').parentElement as HTMLElement;
        fireEvent.mouseDown(element);
        fireEvent.mouseUp(element);
        fireEvent.click(element);
        await waitFor(() => {
            expect(queryByRole('dialog')).not.toBeInTheDocument();
        });
        fireEvent.click(
            getByRole('button', { name: /connexion/i }),
        );
        expect(queryByRole('tabpanel', { name: /connexion/i })).toBeInTheDocument();
        expect(queryByRole('tablist', { name: /connexion tab/i })).toBeInTheDocument();
    });
});

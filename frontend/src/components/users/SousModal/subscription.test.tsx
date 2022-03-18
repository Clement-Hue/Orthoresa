import React from 'react';
import {
    fireEvent, RenderResult, waitFor,
} from '@testing-library/react';
import { mockServError, renderWithStore } from 'test-utils';
import { mocked } from 'ts-jest/utils';
import * as api from '#api';
import { ConnexionContainer } from '#components/users';
import { messages } from '#utils';

jest.mock('#api');
const mockApi = mocked(api);

const SELECT_ORTHO_LABEL = /selectionnez votre ortho/i;
const FIRSTNAME_LABEL = /prénom/i;
const EMAIL_LABEL = /email/i;
const PASSWORD_LABEL = /^mot de passe \*$/i;
const CONFIRM_PASSWORD_LABEL = /^confirmez votre mot de passe/i;
const CGU_LABEL = /j'accepte les conditions/i;
const SUBSCRIPTION_BUTTON_LABEL = /s'enregistrer/i;
const NUMERO_TEL_LABEL = /numéro de tél/i;
const LASSTNAME_LABEL = /^nom \*$/i;

describe('subscription', () => {
    let fixture: RenderResult;

    afterEach(() => {
        jest.clearAllMocks();
    });

    const loadingListOrtho = async () => {
        await waitFor(() => {
            expect(mockApi.getDoctors).toHaveBeenCalled();
        });
    };

    beforeEach(async () => {
        const data = [
            {
                id: 1, lastname: 'Rol', firstname: 'Pierre', email: 'pierre@hotmail.fr', isActive: true,
            },
            {
                id: 2, lastname: 'Fala', firstname: 'Rose', email: 'rose@hotmail.fr', isActive: false,
            },
        ];
        mockApi.getDoctors.mockResolvedValue(data);
        fixture = renderWithStore(
            <ConnexionContainer />,
        );
        fireEvent.click(fixture.getByRole('button', { name: /connexion/i }));
        fireEvent.click(fixture.getByRole('tab', { name: /inscription/i }));
        await loadingListOrtho();
    });

    const fillForm = ({
        lastname = '', firstname = '', password = '',
        email = '', confirmPassword = '', phoneNumber = '',
    }) => {
        const { getByLabelText } = fixture;
        fireEvent.change(
            getByLabelText(LASSTNAME_LABEL), { target: { value: lastname } },
        );
        fireEvent.change(
            getByLabelText(FIRSTNAME_LABEL), { target: { value: firstname } },
        );
        fireEvent.change(
            getByLabelText(EMAIL_LABEL), { target: { value: email } },
        );
        fireEvent.change(
            getByLabelText(NUMERO_TEL_LABEL), { target: { value: phoneNumber } },
        );
        fireEvent.change(
            getByLabelText(PASSWORD_LABEL), { target: { value: password } },
        );
        fireEvent.change(
            getByLabelText(CONFIRM_PASSWORD_LABEL), { target: { value: confirmPassword } },
        );
    };

    it('should disable register button while not accepting conditions', async () => {
        const { getByRole } = fixture;
        expect(getByRole('button', { name: SUBSCRIPTION_BUTTON_LABEL })).toBeDisabled();
        fireEvent.click(
            getByRole('checkbox', {
                name: CGU_LABEL,
            }),
        );
        await waitFor(() => {
            expect(getByRole('button', { name: SUBSCRIPTION_BUTTON_LABEL })).toBeEnabled();
        });
    });

    it('should show subscription form', () => {
        const { queryByRole } = fixture;
        expect(queryByRole('tabpanel', { name: /inscription/i })).toBeInTheDocument();
    });

    it('should subscribe the doctor', async () => {
        const {
            getByRole, queryByText, getByLabelText, queryByRole,
        } = fixture;
        fireEvent.click(getByLabelText(/vous êtes orthophoniste \?/i));
        const values = {
            lastname: 'Amoni',
            firstname: 'Paul',
            email: 'paul@hotmail.fr',
            password: 'password',
            confirmPassword: 'password',
            phoneNumber: '',
        };
        fillForm(values);
        fireEvent.click(
            getByRole('checkbox', {
                name: CGU_LABEL,
            }),
        );
        fireEvent.click(
            getByRole('button', { name: SUBSCRIPTION_BUTTON_LABEL }),
        );
        await waitFor(() => {
            const { confirmPassword, ...data } = values;
            expect(mockApi.registration).toHaveBeenCalledWith(data, true);
            expect(queryByRole('tablist', { name: /connexion tab/i })).not.toBeInTheDocument();
            expect(queryByText(/un email vous sera envoyé/i)).toBeInTheDocument();
        });
        fireEvent.click(getByRole('button', { name: /fermer/i }));
        await waitFor(() => {
            expect(queryByRole('dialog')).not.toBeInTheDocument();
        });
    });

    it('should subscribe the patient', async () => {
        const { getByRole, queryByText } = fixture;
        fireEvent.mouseDown(
            getByRole('button', { name: SELECT_ORTHO_LABEL }),
        );
        fireEvent.click(
            getByRole('option', { name: /rose/i }),
        );
        const values = {
            lastname: 'Amoni',
            firstname: 'Paul',
            email: 'paul@hotmail.fr',
            password: 'password',
            confirmPassword: 'password',
            phoneNumber: '',
        };
        fillForm(values);
        fireEvent.click(
            getByRole('checkbox', {
                name: CGU_LABEL,
            }),
        );
        fireEvent.click(
            getByRole('button', { name: SUBSCRIPTION_BUTTON_LABEL }),
        );
        await waitFor(() => {
            const { confirmPassword, ...data } = values;
            expect(mockApi.registration).toHaveBeenCalledWith({
                ...data,
                doctorId: 2,
            }, false);
            expect(queryByText(/un email vous sera envoyé/i)).toBeInTheDocument();
        });
    });

    it('should show server error', async () => {
        const { getByRole, getByText, getByLabelText } = fixture;
        mockApi.registration.mockRejectedValueOnce(mockServError({ field: 'email', msg: 'invalid email' }));
        fireEvent.click(getByLabelText(/vous êtes orthophoniste \?/i));
        const values = {
            lastname: 'Amoni',
            firstname: 'Paul',
            email: 'paul@hotmail.fr',
            password: 'password',
            confirmPassword: 'password',
            phoneNumber: '',
        };
        fillForm(values);
        fireEvent.click(
            getByRole('checkbox', {
                name: CGU_LABEL,
            }),
        );
        fireEvent.click(
            getByRole('button', { name: SUBSCRIPTION_BUTTON_LABEL }),
        );
        await waitFor(() => {
            expect(getByLabelText(EMAIL_LABEL)).toBeInvalid();
            expect(getByText('invalid email')).toBeInTheDocument();
        });
    });

    it('should warn required field', async () => {
        const { getByRole, getByLabelText, getAllByText } = fixture;
        expect(getByLabelText(LASSTNAME_LABEL)).toBeRequired();
        expect(getByLabelText(FIRSTNAME_LABEL)).toBeRequired();
        expect(getByLabelText(EMAIL_LABEL)).toBeRequired();
        expect(getByLabelText(PASSWORD_LABEL)).toBeRequired();
        expect(getByLabelText(CONFIRM_PASSWORD_LABEL)).toBeRequired();
        fireEvent.click(
            getByRole('checkbox', { name: CGU_LABEL }),
        );
        fireEvent.click(
            getByRole('button', { name: SUBSCRIPTION_BUTTON_LABEL }),
        );
        await waitFor(() => {
            expect(getByLabelText(LASSTNAME_LABEL)).toBeInvalid();
            expect(getByLabelText(FIRSTNAME_LABEL)).toBeInvalid();
            expect(getByLabelText(EMAIL_LABEL)).toBeInvalid();
            expect(getByLabelText(PASSWORD_LABEL)).toBeInvalid();
            expect(getByLabelText(CONFIRM_PASSWORD_LABEL)).toBeInvalid();
            expect(getAllByText(messages.REQUIRED)).toHaveLength(5);
        });
    });

    it('should warn invalid email', async () => {
        const { getByRole, getByLabelText, queryByText } = fixture;
        fireEvent.change(getByLabelText(EMAIL_LABEL), { target: { value: 'fefe' } });
        fireEvent.click(getByRole('checkbox', { name: CGU_LABEL }));
        fireEvent.click(getByRole('button', { name: SUBSCRIPTION_BUTTON_LABEL }));
        await waitFor(() => {
            expect(getByLabelText(EMAIL_LABEL)).toBeInvalid();
            expect(queryByText(messages.EMAIL)).toBeInTheDocument();
        });
    });

    it("should warn password and confirm don't match", async () => {
        const { getByRole, getByLabelText, getByText } = fixture;
        fireEvent.click(
            getByRole('checkbox', {
                name: CGU_LABEL,
            }),
        );
        fillForm({
            password: 'password', confirmPassword: 'confirm',
        });
        fireEvent.click(
            getByRole('button', { name: SUBSCRIPTION_BUTTON_LABEL }),
        );
        await waitFor(() => {
            expect(getByLabelText(CONFIRM_PASSWORD_LABEL)).toBeInvalid();
            expect(getByText(messages.PASSWORD_MISMATCH)).toBeInTheDocument();
        });
    });
});

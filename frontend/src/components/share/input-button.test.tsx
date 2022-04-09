import React from 'react';
import {
    fireEvent, RenderResult, waitFor,
} from '@testing-library/react';
import { Form } from 'formik';
import FormGlobalError from 'components/share/form-global-error';
import { FormHandler } from 'utils';
import { messages, Yup } from 'utils/validations';
import { render } from 'test-utils';
import { FormButton } from '#share';
import TextField from './text-field';

describe('test input field', () => {
    let fixture!: RenderResult;
    const onSubmit = jest.fn();

    beforeEach(() => {
        const schema = Yup.object().shape({ test: Yup.string().required().max(6) });
        fixture = render(
            <FormHandler
                initialValues={{ test: '' }}
                validationSchema={schema}
                onSubmit={onSubmit}
            >
                <Form>
                    <FormGlobalError />
                    <TextField
                        label="label"
                        name="test"
                        helperText="helper-text"
                    />
                    <FormButton> save </FormButton>
                </Form>
            </FormHandler>,
        );
    });

    it('should disable on submit', async () => {
        const {
            queryByLabelText, getByRole, queryByRole, getByLabelText,
        } = fixture;
        fireEvent.change(getByLabelText('label'), { target: { value: 'texte' } });
        fireEvent.click(getByRole('button'));
        expect(queryByLabelText('label')).toBeDisabled();
        expect(queryByRole('button', { name: /chargement/i })).toBeInTheDocument();
        expect(queryByRole('button', { name: /chargement/i })).toBeDisabled();
        expect(queryByRole('button', { name: /save/i })).not.toBeInTheDocument();
        await waitFor(() => {
            expect(queryByRole('button', { name: /save/i })).toBeInTheDocument();
            expect(queryByRole('button', { name: /chargement/i })).not.toBeInTheDocument();
            expect(queryByLabelText('label')).toBeEnabled();
        });
    });

    it('should show required field emssage', async () => {
        const { queryByText, getByRole } = fixture;
        expect(queryByText('helper-text')).toBeInTheDocument();
        const button = getByRole('button') as HTMLButtonElement;
        button.disabled = false;
        fireEvent.click(button);
        await waitFor(() => {
            expect(queryByText(messages.REQUIRED)).toBeInTheDocument();
        });
    });

    it('should display global error message', async () => {
        const { getByRole, queryByText, getByLabelText } = fixture;
        onSubmit.mockRejectedValue({
            response: {
                data: {
                    errors: [
                        { message: 'An error occurred' },
                    ],
                },
            },
        });
        fireEvent.change(
            getByLabelText('label'),
            { target: { value: 'texte' } },
        );
        fireEvent.click(getByRole('button'));
        await waitFor(() => {
            expect(queryByText('An error occurred')).toBeInTheDocument();
        });
    });

    it('should disable button when dirty and not valid', async () => {
        const { getByRole, getByLabelText } = fixture;
        expect(getByRole('button')).toBeDisabled();
        fireEvent.change(getByLabelText('label'), { target: { value: 'texte' } });
        expect(getByRole('button', { name: 'save' })).toBeEnabled();
        fireEvent.change(getByLabelText('label'), { target: { value: 'aaaaaaaa' } });
        fireEvent.blur(getByLabelText('label'));
        await waitFor(() => {
            expect(getByRole('button', { name: 'save' })).toBeDisabled();
        });
    });
});

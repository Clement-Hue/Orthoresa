import React from 'react';
import {
    fireEvent, render, RenderResult, waitFor,
} from '@testing-library/react';
import { Form } from 'formik';
import { FormHandler } from '#utils';
import TextField from './text-field';
import { messages, Yup } from '#utils/validations';
import { ButtonNormal } from '#components/share/Buttons';
import FormGlobalError from '#components/share/form-global-error';

describe('test input field', () => {
    let fixture!: RenderResult;
    let disabled: boolean;
    const onSubmit = jest.fn();

    beforeEach(() => {
        const schema = Yup.object().shape({ test: Yup.string().required() });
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
                    <ButtonNormal disabled={disabled}> save </ButtonNormal>
                </Form>
            </FormHandler>,
        );
    });

    it('should disable on submit', async () => {
        const { queryByLabelText, getByRole, queryByRole } = fixture;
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
        fireEvent.click(getByRole('button'));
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
});

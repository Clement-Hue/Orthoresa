import React from 'react';
import {
    fireEvent, render, RenderResult, waitFor,
} from '@testing-library/react';
import { Form } from 'formik';
import { FormHandler } from '#utils';
import { InputField } from './Input';
import { messages, Yup } from '#utils/validations';
import { ButtonNormal } from '#components/share/Buttons';

describe('test input field', () => {
    let fixture!: RenderResult;

    beforeEach(() => {
        const schema = Yup.object().shape({ test: Yup.string().required() });
        fixture = render(
            <FormHandler
                initialValues={{ test: '' }}
                validationSchema={schema}
                onSubmit={async () => {}}
            >
                {() => (
                    <Form>
                        <InputField
                            label="label"
                            name="test"
                            helperText="helper-text"
                        />
                        <ButtonNormal> save </ButtonNormal>
                    </Form>
                )}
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
});

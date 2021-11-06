import React from 'react';
import {
    fireEvent, render, RenderResult, waitFor,
} from '@testing-library/react';
import { Form } from 'formik';
import { mockServError } from 'test-utils';
import { FormHandler } from '#utils/index';
import { InputField } from '#components/share/Input';
import { ButtonNormal } from '#share';
import { messages, Yup } from '#utils/validations';
import Mock = jest.Mock;

describe('form handler component', () => {
    let fixture: RenderResult;
    let apiCall: Mock;

    beforeEach(() => {
        apiCall = jest.fn();
        fixture = render(
            <FormHandler
                initialValues={{ field1: '', field2: '' }}
                validationSchema={Yup.object().shape({
                    field1: Yup.string().required(),
                    field2: Yup.string().required(),
                })}
                onSubmit={async () => {
                    await apiCall();
                }}
            >
                <Form>
                    <InputField
                        label="field1"
                        name="field1"
                    />
                    <InputField
                        label="field2"
                        name="field2"
                    />
                    <ButtonNormal>save</ButtonNormal>
                </Form>
            </FormHandler>,
        );
    });

    it('should show error on blur', async () => {
        const { getByLabelText, queryByText } = fixture;
        getByLabelText('field1').focus();
        getByLabelText('field2').focus();
        await waitFor(() => {
            expect(queryByText(messages.REQUIRED)).toBeInTheDocument();
        });
    });

    it("shouldn't show error on change", async () => {
        const { getByLabelText, queryByText } = fixture;
        fireEvent.change(
            getByLabelText('field1'),
            { target: { value: '' } },
        );
        await waitFor(() => {
            expect(queryByText(messages.REQUIRED)).not.toBeInTheDocument();
        });
    });

    it('should show server error', async () => {
        const { getByLabelText, queryByText, getByRole } = fixture;
        apiCall.mockRejectedValueOnce(mockServError({ field: 'field1', msg: 'invalid field1' }));
        fireEvent.change(
            getByLabelText('field1'),
            { target: { value: 'val' } },
        );
        fireEvent.change(
            getByLabelText('field2'),
            { target: { value: 'val' } },
        );
        fireEvent.click(getByRole('button'));
        await waitFor(() => {
            expect(queryByText('invalid field1')).toBeInTheDocument();
        });
    });
});

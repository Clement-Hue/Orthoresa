import React from 'react';
import { render } from 'test-utils';
import { fireEvent, waitFor } from '@testing-library/react';
import { EditField } from '#share';

describe('Edit field', () => {
    it('should display the value', () => {
        const { queryByRole, queryByText } = render(<EditField initValue="Pierre" />);
        expect(queryByText(/pierre/i)).toBeInTheDocument();
        expect(queryByRole('textbox')).not.toBeInTheDocument();
    });

    it('should display the textbox when edit is true', () => {
        const { queryByRole, queryByText } = render(<EditField initValue="Pierre" edit />);
        expect(queryByRole('textbox')).toHaveValue('Pierre');
        expect(queryByText(/pierre/i)).not.toBeInTheDocument();
    });

    it('should call handleValidate when clicking on validate icon', async () => {
        const handleValidate = jest.fn();
        const { getByRole } = render(<EditField initValue="Pierre" edit onValidate={handleValidate} />);
        fireEvent.change(getByRole('textbox'), { target: { value: 'Roger' } });
        fireEvent.click(getByRole('button', { name: /valider/i }));
        expect(getByRole('textbox')).toBeDisabled();
        expect(handleValidate).toHaveBeenCalledWith('Roger');
        await waitFor(() => {
            expect(getByRole('textbox')).toBeEnabled();
        });
    });

    it('should call handleValidate when pressing enter', async () => {
        const handleValidate = jest.fn();
        const { getByRole } = render(<EditField initValue="Pierre" edit onValidate={handleValidate} />);
        const textbox = getByRole('textbox');
        fireEvent.keyDown(textbox, { key: 'Enter', code: 'Enter', charCode: 13 });
        await waitFor(() => {
            expect(handleValidate).toHaveBeenCalled();
        });
    });

    it('should call handleCancel when clicking on cancel icon', () => {
        const handleCancel = jest.fn();
        const { getByRole } = render(<EditField initValue="Pierre" edit onCancel={handleCancel} />);
        fireEvent.change(getByRole('textbox'), { target: { value: 'Roger' } });
        fireEvent.click(getByRole('button', { name: /annuler/i }));
        expect(getByRole('textbox')).toHaveValue('Pierre');
        expect(handleCancel).toHaveBeenCalled();
    });

    it('should call handleCancel when pressing escape', () => {
        const handleCancel = jest.fn();
        const { getByRole } = render(<EditField initValue="Pierre" edit onCancel={handleCancel} />);
        const textbox = getByRole('textbox');
        fireEvent.keyDown(textbox, { key: 'Escape', code: 'Escape', charCode: 27 });
        expect(handleCancel).toHaveBeenCalled();
    });

    it('should reset to initValue when occuring an error during the validation', async () => {
        const handleValidate = jest.fn().mockRejectedValue('error');
        const { getByRole } = render(<EditField initValue="Pierre" edit onValidate={handleValidate} />);
        fireEvent.change(getByRole('textbox'), { target: { value: 'Roger' } });
        fireEvent.click(getByRole('button', { name: /valider/i }));
        expect(handleValidate).toHaveBeenCalledWith('Roger');
        await waitFor(() => {
            expect(getByRole('textbox')).toHaveValue('Pierre');
        });
    });
});

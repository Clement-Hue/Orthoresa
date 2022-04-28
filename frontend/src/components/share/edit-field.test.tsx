import React from 'react';
import { render } from 'test-utils';
import { fireEvent } from '@testing-library/react';
import { EditField } from '#share';

describe('Edit field', () => {
    it('should display the value', () => {
        const { queryByRole, queryByText } = render(<EditField value="Pierre" />);
        expect(queryByText(/pierre/i)).toBeInTheDocument();
        expect(queryByRole('textbox')).not.toBeInTheDocument();
    });

    it('should display the textbox when edit is true', () => {
        const { queryByRole, queryByText } = render(<EditField value="Pierre" edit />);
        expect(queryByRole('textbox')).toHaveValue('Pierre');
        expect(queryByText(/pierre/i)).not.toBeInTheDocument();
    });

    it('should call handleValidate when clicking on validate icon', () => {
        const handleValidate = jest.fn();
        const { getByRole } = render(<EditField value="Pierre" edit onValidate={handleValidate} />);
        fireEvent.click(getByRole('button', { name: /valider/i }));
        expect(handleValidate).toHaveBeenCalled();
    });

    it('should call handleValidate when pressing enter', () => {
        const handleValidate = jest.fn();
        const { getByRole } = render(<EditField value="Pierre" edit onValidate={handleValidate} />);
        const textbox = getByRole('textbox');
        fireEvent.keyDown(textbox, { key: 'Enter', code: 'Enter', charCode: 13 });
        expect(handleValidate).toHaveBeenCalled();
    });

    it('should call handleCancel when clicking on cancel icon', () => {
        const handleCancel = jest.fn();
        const { getByRole } = render(<EditField value="Pierre" edit onCancel={handleCancel} />);
        fireEvent.click(getByRole('button', { name: /annuler/i }));
        expect(handleCancel).toHaveBeenCalled();
    });

    it('should call handleCancel when pressing escape', () => {
        const handleCancel = jest.fn();
        const { getByRole } = render(<EditField value="Pierre" edit onCancel={handleCancel} />);
        const textbox = getByRole('textbox');
        fireEvent.keyDown(textbox, { key: 'Escape', code: 'Escape', charCode: 27 });
        expect(handleCancel).toHaveBeenCalled();
    });
});

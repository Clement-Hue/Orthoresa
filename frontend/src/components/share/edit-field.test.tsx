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

    it('should call handleCancel when clicking on cancel icon', () => {
        const handleCancel = jest.fn();
        const { getByRole } = render(<EditField value="Pierre" edit onCancel={handleCancel} />);
        fireEvent.click(getByRole('button', { name: /annuler/i }));
        expect(handleCancel).toHaveBeenCalled();
    });
});

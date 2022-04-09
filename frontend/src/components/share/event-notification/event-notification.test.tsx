import React from 'react';
import { render } from 'test-utils';
import EventNotification from 'components/share/event-notification/event-notification';
import { fireEvent } from '@testing-library/react';

describe('Event notification', () => {
    it("should call onClose when clicking on 'Ok'", () => {
        const onClose = jest.fn();
        const { getByRole } = render(<EventNotification open onClose={onClose} />);
        fireEvent.click(getByRole('button', { name: /ok/i }));
        expect(onClose).toHaveBeenCalled();
    });

    it('should show if open is true', () => {
        const { queryByRole } = render(<EventNotification open />);
        expect(queryByRole('alertdialog')).toBeInTheDocument();
    });

    it('should not show if open is not true', () => {
        const { queryByRole } = render(<EventNotification />);
        expect(queryByRole('alertdialog')).not.toBeInTheDocument();
    });
});

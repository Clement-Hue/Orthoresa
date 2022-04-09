import React from 'react';
import { render } from 'test-utils';
import EventContent from 'components/doctor-panel/agenda/event-content';
import { fireEvent } from '@testing-library/react';

describe('Event content dialog', () => {
    let absEvent: any;
    let rdvEvent: any;
    beforeEach(() => {
        absEvent = {
            title: '',
            extendedProps: {
                data: {
                    id: 1,
                    start: new Date(2022, 1, 1, 10).toISOString(),
                    end: new Date(2022, 1, 1, 15).toISOString(),
                },
            },
            source: { id: 'abs' },
        };

        rdvEvent = {
            title: 'Pierre Ninet',
            extendedProps: {
                data: {
                    start: '2021-05-24T10:30',
                    end: '2021-05-24T11:45',
                    id: 1,
                    comment: 'Patient récurrent',
                    patient: { pseudo: 'Pierre Ninet', id: 1 },
                    confirm: false,
                    takeBy: 'Doctor',
                },
            },
            source: { id: 'rdv' },
        };
    });

    it('should display popover on mouse over on rendez-vous', () => {
        const { getByText, queryByRole, getByRole } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        expect(queryByRole('dialog')).not.toBeInTheDocument();
        fireEvent.mouseEnter(getByText(/11:00 - 11:30/i));
        expect(queryByRole('dialog', { name: /pierre ninet/i })).toBeInTheDocument();
        fireEvent.mouseLeave(getByRole('dialog'));
        expect(queryByRole('dialog', { name: /pierre ninet/i })).not.toBeInTheDocument();
    });

    it('should not display popover on mouse over on absence', () => {
        const { getByText, queryByRole } = render(<EventContent event={absEvent} timeText="11:00 - 11:30" />);
        expect(queryByRole('dialog')).not.toBeInTheDocument();
        fireEvent.mouseEnter(getByText(/11:00 - 11:30/i));
        expect(queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('should display take by doctor', () => {
        const { getByText, queryByText } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        fireEvent.mouseEnter(getByText(/11:00 - 11:30/i));
        expect(queryByText(/pris par vous/i)).toBeInTheDocument();
    });

    it('should display take by the patient', () => {
        rdvEvent.extendedProps.data.takeBy = 'Patient';
        const { getByText, queryByText } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        fireEvent.mouseEnter(getByText(/11:00 - 11:30/i));
        expect(queryByText(/pris par le patient/i)).toBeInTheDocument();
    });

    it('should not display new chip', () => {
        const { queryByText } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        expect(queryByText(/nouveau/i)).not.toBeInTheDocument();
    });

    it('should display new chip', () => {
        rdvEvent.extendedProps.data.takeBy = 'Patient';
        rdvEvent.extendedProps.data.confirm = false;
        const { queryByText } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        expect(queryByText(/nouveau/i)).toBeInTheDocument();
    });

    it('should trigger click on event when clicking on popover', () => {
        const { getByText, getByRole, container } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        const eventClick = jest.fn();
        container.onclick = eventClick;
        fireEvent.mouseEnter(getByText(/11:00 - 11:30/i));
        fireEvent.click(getByRole('dialog'));
        expect(eventClick).toHaveBeenCalled();
    });
});

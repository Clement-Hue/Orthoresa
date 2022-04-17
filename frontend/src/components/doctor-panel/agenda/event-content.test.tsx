import React from 'react';
import { render } from 'test-utils';
import EventContent from 'components/doctor-panel/agenda/event-content';
import { fireEvent } from '@testing-library/react';

describe('Event content dialog', () => {
    let absEvent: any;
    let rdvEvent: any;

    beforeAll(() => {
        jest.useFakeTimers();
        jest.setSystemTime(new Date(2021, 4, 1));
    });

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
                    start: new Date(2021, 4, 24, 10, 30).toISOString(),
                    end: new Date(2021, 4, 24, 11, 45).toISOString(),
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

    afterAll(() => {
        jest.runOnlyPendingTimers();
        jest.useRealTimers();
    });

    it('should display popover on mouse over on rendez-vous', () => {
        const { getByText, queryByRole, getByRole } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        expect(queryByRole('dialog')).not.toBeInTheDocument();
        fireEvent.mouseEnter(getByText(/11:00 - 11:30/i));
        expect(queryByRole('dialog', { name: /pierre ninet/i })).toBeInTheDocument();
        fireEvent.mouseLeave(getByRole('dialog'));
        expect(queryByRole('dialog', { name: /pierre ninet/i })).not.toBeInTheDocument();
    });

    it('should show the rendez-vous is not confirmed', () => {
        rdvEvent.extendedProps.data.confirm = false;
        const { getByText, queryByText } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        fireEvent.mouseEnter(getByText(/11:00 - 11:30/i));
        expect(queryByText(/rendez-vous n'est pas confirmé/i)).toBeInTheDocument();
    });

    it('should not show the rendez-vous is not confirmed', () => {
        rdvEvent.extendedProps.data.confirm = true;
        const { getByText, queryByText } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        fireEvent.mouseEnter(getByText(/11:00 - 11:30/i));
        expect(queryByText(/rendez-vous n'est pas confirmé/i)).not.toBeInTheDocument();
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
        expect(queryByText(/demandé par le patient/i)).toBeInTheDocument();
    });

    it('should not display new chip if not taken by the patient and not confirmed', () => {
        const { queryByText } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        expect(queryByText(/nouveau/i)).not.toBeInTheDocument();
    });

    it('should display new chip if taken by the patient and not confirmed', () => {
        rdvEvent.extendedProps.data.takeBy = 'Patient';
        rdvEvent.extendedProps.data.confirm = false;
        const { queryByText } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        expect(queryByText(/nouveau/i)).toBeInTheDocument();
    });

    it('should not display new chip if the rendez-vous is passed', () => {
        rdvEvent.extendedProps.data.takeBy = 'Patient';
        rdvEvent.extendedProps.data.confirm = false;
        rdvEvent.extendedProps.data.start = '2021-03-24T11:00';
        rdvEvent.extendedProps.data.end = '2021-03-24T11:45';
        const { queryByText } = render(<EventContent event={rdvEvent} timeText="11:00 - 11:30" />);
        expect(queryByText(/nouveau/i)).not.toBeInTheDocument();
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

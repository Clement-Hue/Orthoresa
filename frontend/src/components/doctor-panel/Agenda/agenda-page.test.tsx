import React from 'react';
import { RenderResult } from '@testing-library/react';
import { render } from 'test-utils';
import AgendaPage from 'components/doctor-panel/Agenda/AgendaPage';
import { mocked } from 'jest-mock';
import * as api from 'api';

jest.mock('api');
const mockApi = mocked(api);

describe('Agenda page', () => {
    let fixture: RenderResult;

    beforeAll(() => {
        jest.useFakeTimers().setSystemTime(new Date('2022-01-03'));
    });

    beforeEach(() => {
        mockApi.getDoctorSetting.mockResolvedValue(
            {
                nbOpenWeek: 0,
                days: [
                    {
                        name: 'mon',
                        activate: true,
                        start: '08:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 55,
                    },
                    {
                        name: 'tue',
                        activate: true,
                        start: '09:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 56,
                    },
                    {
                        name: 'wed',
                        activate: true,
                        start: '09:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 57,
                    },
                    {
                        name: 'thu',
                        activate: false,
                        start: '09:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 58,
                    },
                    {
                        name: 'fri',
                        activate: true,
                        start: '09:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 59,
                    },
                    {
                        name: 'sat',
                        activate: true,
                        start: '09:00:00',
                        end: '18:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 60,
                    },
                ],
            },
        );
        mockApi.getRdvs.mockResolvedValue([]);
        mockApi.getAbsences.mockResolvedValue([]);
        fixture = render(
            <AgendaPage />,
        );
        fixture.findByRole('grid');
    });

    it('should open add event dialog', () => {
        const { getAllByRole } = fixture;
        getAllByRole('gridcell');
        getAllByRole('columnheader', { name: '3 janvier 2022' });
    });
});

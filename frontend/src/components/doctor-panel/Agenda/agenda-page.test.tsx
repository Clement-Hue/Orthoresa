import React from 'react';
import { render } from 'test-utils';
import { mocked } from 'jest-mock';
import * as api from 'api';
import Agenda, {
    getAbsences,
    getRendezVous,
    handleAddedAbs,
    handleAddedRdv,
} from 'components/doctor-panel/Agenda/agenda';
import { Absence, RendezVous } from 'types';
import { CalendarApi, EventInput } from '@fullcalendar/core';

jest.mock('api');
const mockApi = mocked(api);
const calendarApi = {
    addEvent: jest.fn(),
} as unknown as CalendarApi;

const rdvList: RendezVous[] = [
    {
        start: '2021-05-24T10:30',
        end: '2021-05-24T11:45',
        id: 1,
        comment: 'Patient récurrent',
        patient: { pseudo: 'Pierre Ninet', id: 1 },
        confirm: false,
        takeBy: 'Doctor',
    },
    {
        start: '2021-05-25T11:30',
        end: '2021-05-25T12:00',
        id: 2,
        comment: '',
        patient: { pseudo: 'Michel Drucker', id: 2 },
        confirm: true,
        takeBy: 'Patient',
    },
];

const absList: Absence[] = [
    {
        id: 1,
        start: new Date(2022, 1, 1, 10).toISOString(),
        end: new Date(2022, 1, 1, 15).toISOString(),
    },
    {
        id: 1,
        start: new Date(2022, 1, 2, 11).toISOString(),
        end: new Date(2022, 1, 2, 14).toISOString(),
        reason: 'vacance',
    },
];
describe('Agenda page', () => {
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
    });

    it('should render the agenda', () => {
        render(<Agenda />);
    });

    it('should get all absences', async () => {
        mockApi.getAbsences.mockResolvedValue(absList);
        const events = await getAbsences(new Date(2022, 1, 1), new Date(2022, 2, 1));
        expect(events).toEqual([
            {
                title: absList[0].reason,
                start: absList[0].start,
                end: absList[0].end,
                extendedProps: { data: absList[0], type: 'abs' },
            },
            {
                title: absList[1].reason,
                start: absList[1].start,
                end: absList[1].end,
                extendedProps: { data: absList[1], type: 'abs' },
            },
        ]);
    });

    it('should get all rendez-vous', async () => {
        mockApi.getRdvs.mockResolvedValue(rdvList);
        const events = await getRendezVous(new Date(2022, 1, 1), new Date(2022, 2, 1));
        expect(events).toEqual([
            {
                title: rdvList[0].patient.pseudo,
                start: rdvList[0].start,
                end: rdvList[0].end,
                extendedProps: {
                    data: rdvList[0],
                    type: 'rdv',
                },
            },
            {
                title: rdvList[1].patient.pseudo,
                start: rdvList[1].start,
                end: rdvList[1].end,
                extendedProps: {
                    data: rdvList[1],
                    type: 'rdv',
                },
            },
        ]);
    });

    it('should add the added absence to the calendar', () => {
        handleAddedAbs(absList, calendarApi);
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            title: absList[0].reason,
            start: absList[0].start,
            end: absList[0].end,
            extendedProps: { data: absList[0], type: 'abs' },
        } as EventInput, 'abs');
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            title: absList[1].reason,
            start: absList[1].start,
            end: absList[1].end,
            extendedProps: { data: absList[1], type: 'abs' },
        } as EventInput, 'abs');
    });

    it('should add the added rendez-vous to the calendar', () => {
        handleAddedRdv(rdvList, calendarApi);
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            title: rdvList[0].patient.pseudo,
            start: rdvList[0].start,
            end: rdvList[0].end,
            extendedProps: {
                data: rdvList[0],
                type: 'rdv',
            },
        } as EventInput, 'rdv');
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            title: rdvList[1].patient.pseudo,
            start: rdvList[1].start,
            end: rdvList[1].end,
            extendedProps: {
                data: rdvList[1],
                type: 'rdv',
            },
        } as EventInput, 'rdv');
    });
});

import React from 'react';
import { render } from 'test-utils';
import { mocked } from 'jest-mock';
import * as api from 'api';
import Agenda, {
    getAbsences,
    getRendezVous,
    handleAddedAbs,
    handleAddedRdv, handleDeletedAbs, handleDeletedRdv, handleUpdatedAbs, handleUpdatedRdv,
} from 'components/doctor-panel/Agenda/agenda';
import { Absence, RendezVous } from 'types';
import { CalendarApi, EventInput } from '@fullcalendar/core';
import theme from 'theme';

jest.mock('api');
const mockApi = mocked(api);
const calendarApi = {
    addEvent: jest.fn(),
    getEvents: jest.fn(),
    getEventById: jest.fn(),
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
        id: 2,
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
                id: `abs_${absList[0].id}`,
                title: absList[0].reason,
                start: absList[0].start,
                end: absList[0].end,
                extendedProps: { data: absList[0] },
            },
            {
                id: `abs_${absList[1].id}`,
                title: absList[1].reason,
                start: absList[1].start,
                end: absList[1].end,
                extendedProps: { data: absList[1] },
            },
        ]);
    });

    it('should get all rendez-vous', async () => {
        mockApi.getRdvs.mockResolvedValue(rdvList);
        const events = await getRendezVous(theme)(
            new Date(2022, 1, 1),
            new Date(2022, 2, 1),
        );
        expect(events).toEqual([
            {
                id: `rdv_${rdvList[0].id}`,
                title: rdvList[0].patient.pseudo,
                start: rdvList[0].start,
                end: rdvList[0].end,
                extendedProps: {
                    data: rdvList[0],
                },
            },
            {
                id: `rdv_${rdvList[1].id}`,
                title: rdvList[1].patient.pseudo,
                start: rdvList[1].start,
                end: rdvList[1].end,
                backgroundColor: theme.palette.events.confirmedRdv,
                extendedProps: {
                    data: rdvList[1],
                },
            },
        ]);
    });

    it('should add the added absence to the calendar', () => {
        handleAddedAbs(calendarApi)(absList);
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            id: `abs_${absList[0].id}`,
            title: absList[0].reason,
            start: absList[0].start,
            end: absList[0].end,
            extendedProps: { data: absList[0] },
        } as EventInput, 'abs');
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            id: `abs_${absList[1].id}`,
            title: absList[1].reason,
            start: absList[1].start,
            end: absList[1].end,
            extendedProps: { data: absList[1] },
        } as EventInput, 'abs');
    });

    it('should add the added rendez-vous to the calendar', () => {
        handleAddedRdv(calendarApi, theme)(rdvList);
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            id: `rdv_${rdvList[0].id}`,
            title: rdvList[0].patient.pseudo,
            start: rdvList[0].start,
            end: rdvList[0].end,
            extendedProps: {
                data: rdvList[0],
            },
        } as EventInput, 'rdv');
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            id: `rdv_${rdvList[1].id}`,
            title: rdvList[1].patient.pseudo,
            start: rdvList[1].start,
            end: rdvList[1].end,
            backgroundColor: theme.palette.events.confirmedRdv,
            extendedProps: {
                data: rdvList[1],
            },
        } as EventInput, 'rdv');
    });

    it('should update absence and add renewed ones', () => {
        const [updatedAbs, ...renewedAbs] = absList;
        const absEvent = {
            extendedProps: {
                data: { id: updatedAbs.id },
            },
            setDates: jest.fn(),
            setExtendedProp: jest.fn(),
            setProp: jest.fn(),
        };
        (calendarApi.getEventById as unknown as jest.Mock).mockImplementation((id) => (
            `abs_${updatedAbs.id}` === id ? absEvent : null));
        handleUpdatedAbs(calendarApi)(updatedAbs, renewedAbs);
        expect(absEvent.setDates).toHaveBeenCalledWith(updatedAbs.start, updatedAbs.end);
        expect(absEvent.setProp).toHaveBeenCalledWith('title', updatedAbs.reason);
        expect(absEvent.setExtendedProp).toHaveBeenCalledWith('data', updatedAbs);
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            id: `abs_${absList[1].id}`,
            title: absList[1].reason,
            start: absList[1].start,
            end: absList[1].end,
            extendedProps: { data: absList[1] },
        } as EventInput, 'abs');
    });

    it('should update rendez-vous and add renewed ones', () => {
        const [{ ...updatedRdv }, ...renewedRdv] = rdvList;
        updatedRdv.confirm = true;
        const rdvEvent = {
            extendedProps: {
                data: { id: updatedRdv.id },
            },
            setDates: jest.fn(),
            setExtendedProp: jest.fn(),
            setProp: jest.fn(),
        };
        (calendarApi.getEventById as unknown as jest.Mock).mockImplementation((id) => (
            `rdv_${updatedRdv.id}` === id ? rdvEvent : null));
        handleUpdatedRdv(calendarApi, theme)(updatedRdv, renewedRdv);
        expect(rdvEvent.setDates).toHaveBeenCalledWith(updatedRdv.start, updatedRdv.end);
        expect(rdvEvent.setProp).toHaveBeenCalledWith('title', updatedRdv.patient.pseudo);
        expect(rdvEvent.setProp).toHaveBeenCalledWith('backgroundColor', theme.palette.events.confirmedRdv);
        expect(rdvEvent.setExtendedProp).toHaveBeenCalledWith('data', updatedRdv);
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            id: `rdv_${rdvList[1].id}`,
            title: rdvList[1].patient.pseudo,
            start: rdvList[1].start,
            end: rdvList[1].end,
            backgroundColor: theme.palette.events.confirmedRdv,
            extendedProps: { data: rdvList[1] },
        } as EventInput, 'rdv');
    });

    it('should remove a deleted rdv', () => {
        const rdvEvent = {
            extendedProps: {
                data: { id: rdvList[0].id },
            },
            remove: jest.fn(),
        };
        (calendarApi.getEventById as unknown as jest.Mock).mockImplementation((id) => (
            `rdv_${rdvList[0].id}` === id ? rdvEvent : null));
        handleDeletedRdv(calendarApi)(rdvList[0].id);
        expect(rdvEvent.remove).toHaveBeenCalled();
    });

    it('should remove a deleted abs', () => {
        const absEvent = {
            extendedProps: {
                data: { id: absList[0].id },
            },
            remove: jest.fn(),
        };
        (calendarApi.getEventById as unknown as jest.Mock).mockImplementation((id) => (
            `abs_${absList[0].id}` === id ? absEvent : null));
        handleDeletedAbs(calendarApi)(absList[0].id);
        expect(absEvent.remove).toHaveBeenCalled();
    });
});

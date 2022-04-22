import React from 'react';
import { MockSocketIo, render } from 'test-utils';
import { mocked } from 'jest-mock';
import * as api from 'api';
import Agenda from 'components/doctor-panel/agenda/agenda';
import {
    Absence, CancelledRdvData, Day, RendezVous, SocketEvent,
} from 'types';
import { CalendarApi, EventInput } from '@fullcalendar/core';
import theme from 'theme';
import { waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from 'components/app';
import io from 'socket.io-client';
import routes from 'routes';
import * as utils from './utils';

const calendarApi = {
    addEvent: jest.fn(),
    getEvents: jest.fn(),
    getEventById: jest.fn(),
} as unknown as CalendarApi;
jest.mock('api');
jest.mock('socket.io-client');
const mockApi = mocked(api);
const mockIo = mocked(io);

const rdvList: RendezVous[] = [
    {
        start: '2021-05-24T10:30',
        end: '2021-05-24T11:45',
        id: 1,
        comment: 'Patient récurrent',
        patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
        confirm: false,
        takeBy: 'Doctor',
    },
    {
        start: '2021-05-25T11:30',
        end: '2021-05-25T12:00',
        id: 2,
        comment: '',
        patient: { firstname: 'Michel', lastname: 'Drucker', id: 2 },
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

const days: Day[] = [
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
];

describe('Agenda utils', () => {
    it('should get all absences', async () => {
        mockApi.getAbsences.mockResolvedValue(absList);
        const events = await utils.getAbsenceEvents(new Date(2022, 1, 1), new Date(2022, 2, 1));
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
        const events = await utils.getRendezVousEvents(theme)(
            new Date(2022, 1, 1),
            new Date(2022, 2, 1),
        );
        expect(events).toEqual([
            {
                id: `rdv_${rdvList[0].id}`,
                title: `${rdvList[0].patient.firstname} ${rdvList[0].patient.lastname}`,
                start: rdvList[0].start,
                end: rdvList[0].end,
                extendedProps: {
                    data: rdvList[0],
                },
            },
            {
                id: `rdv_${rdvList[1].id}`,
                title: `${rdvList[1].patient.firstname} ${rdvList[1].patient.lastname}`,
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
        utils.addAbsToCalendar(calendarApi)(absList);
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
        utils.addRdvToCalendar(calendarApi, theme)(rdvList);
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            id: `rdv_${rdvList[0].id}`,
            title: `${rdvList[0].patient.firstname} ${rdvList[0].patient.lastname}`,
            start: rdvList[0].start,
            end: rdvList[0].end,
            extendedProps: {
                data: rdvList[0],
            },
        } as EventInput, 'rdv');
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            id: `rdv_${rdvList[1].id}`,
            title: `${rdvList[1].patient.firstname} ${rdvList[1].patient.lastname}`,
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
        utils.updateAbsOnCalendar(calendarApi)(updatedAbs, renewedAbs);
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
        utils.updateRdvOnCalendar(calendarApi, theme)(updatedRdv, renewedRdv);
        expect(rdvEvent.setDates).toHaveBeenCalledWith(updatedRdv.start, updatedRdv.end);
        expect(rdvEvent.setProp).toHaveBeenCalledWith('title', `${updatedRdv.patient.firstname} ${updatedRdv.patient.lastname}`);
        expect(rdvEvent.setProp).toHaveBeenCalledWith('backgroundColor', theme.palette.events.confirmedRdv);
        expect(rdvEvent.setExtendedProp).toHaveBeenCalledWith('data', updatedRdv);
        expect(calendarApi.addEvent).toHaveBeenCalledWith({
            id: `rdv_${rdvList[1].id}`,
            title: `${rdvList[1].patient.firstname} ${rdvList[1].patient.lastname}`,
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
        utils.removeRdvFromCalendar(calendarApi)(rdvList[0].id);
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
        utils.removeAbsFromCalendar(calendarApi)(absList[0].id);
        expect(absEvent.remove).toHaveBeenCalled();
    });

    it('should get business hours', () => {
        const getDayBusiness = (i:number) => ([
            {
                daysOfWeek: [i + 1],
                startTime: days[i].start,
                endTime: days[i].startBreak,
            },
            {
                daysOfWeek: [i + 1],
                startTime: days[i].endBreak,
                endTime: days[i].end,
            },
        ]);
        const hours = utils.makeBusinessHours(days);
        expect(hours).toEqual([
            ...getDayBusiness(0),
            ...getDayBusiness(1),
            ...getDayBusiness(2),
            ...getDayBusiness(4),
            ...getDayBusiness(5),
        ]);
    });
});

describe('Agenda rendering and realtime events', () => {
    beforeEach(() => {
        mockApi.getDoctorSetting.mockResolvedValue({ nbOpenWeek: 1, days });
        mockApi.getRdvs.mockResolvedValue([]);
        mockApi.getAbsences.mockResolvedValue([]);
    });

    it('should render the agenda with spinner during business hours fetching', async () => {
        const { queryByRole } = render(<Agenda />);
        await waitFor(() => {
            expect(queryByRole('progressbar')).toBeInTheDocument();
        });
    });

    it('should add the rendez-vous taken by the patient in real time', async () => {
        const socket = new MockSocketIo();
        mockIo.mockReturnValue(socket as any);
        const addToCalendar = jest.fn();
        jest.spyOn(utils, 'addRdvToCalendar').mockReturnValue(addToCalendar);
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
        const newRdv: RendezVous = {
            start: new Date(2022, 5, 24, 10, 30).toISOString(),
            end: new Date(2022, 5, 24, 11, 30).toISOString(),
            id: 1,
            comment: 'Patient récurrent',
            patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
            confirm: false,
            takeBy: 'Doctor',
        };
        render(
            <MemoryRouter
                initialIndex={0}
                initialEntries={[routes.orthoPanel.agenda]}
            >
                <App />
            </MemoryRouter>,
        );
        await waitFor(() => expect(mockIo).toHaveBeenCalled());
        socket.socketServer.emit(SocketEvent.NEW_RDV, newRdv);
        await waitFor(() => {
            expect(addToCalendar).toHaveBeenCalledWith([newRdv]);
        });
    });

    it('should remove the rendez-vous cancelled by the patient in real time', async () => {
        const socket = new MockSocketIo();
        mockIo.mockReturnValue(socket as any);
        const removeRdvFromCalendar = jest.fn();
        jest.spyOn(utils, 'removeRdvFromCalendar').mockReturnValue(removeRdvFromCalendar);
        mockApi.refreshRefreshToken.mockResolvedValue({ refresh: 'refresh' });
        mockApi.getRole.mockResolvedValue({ role: 'Doctor' });
        const cancelledRdv: CancelledRdvData = {
            start: new Date(2022, 5, 24, 10, 30).toISOString(),
            end: new Date(2022, 5, 24, 11, 30).toISOString(),
            id: 10,
            comment: 'Patient récurrent',
            patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
            confirm: false,
            takeBy: 'Patient',
            reason: 'empéchement',
        };
        mockApi.getRdvs.mockResolvedValue([cancelledRdv]);
        render(
            <MemoryRouter
                initialIndex={0}
                initialEntries={[routes.orthoPanel.agenda]}
            >
                <App />
            </MemoryRouter>,
        );
        await waitFor(() => expect(mockIo).toHaveBeenCalled());
        socket.socketServer.emit(SocketEvent.CANCELLED_RDV, cancelledRdv);
        await waitFor(() => {
            expect(removeRdvFromCalendar).toHaveBeenCalledWith(cancelledRdv.id);
        });
    });
});

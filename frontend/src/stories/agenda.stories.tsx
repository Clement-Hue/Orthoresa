import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Agenda from 'components/doctor-panel/agenda/agenda';
import moment from 'moment';

export default {
    title: 'Agenda',
    component: Agenda,
    parameters: {
        mockData: [
            {
                url: 'http://localhost:8000/api/settings/',
                method: 'GET',
                status: 200,
                response: {
                    nbOpenWeek: 2,
                    days: {},
                },
            },
            {
                url: `http://localhost:8000/api/rendez-vous/?start=${moment().weekday(1)}&fin=${moment().weekday(7)}`,
                method: 'GET',
                status: 200,
                response: [
                    {
                        start: moment().set({ hour: 8, minute: 45 }).toISOString(),
                        end: moment().set({ hour: 9, minute: 15 }).toISOString(),
                        id: 2,
                        comment: '',
                        patient: { firstname: 'Michel', lastname: 'Drucker', id: 2 },
                        confirm: false,
                        takeBy: 'Patient',
                    },
                    {
                        start: moment().set({ hour: 9, minute: 45 }).toISOString(),
                        end: moment().set({ hour: 10, minute: 15 }).toISOString(),
                        id: 1,
                        comment: 'Patient récurrent',
                        patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
                        confirm: true,
                        takeBy: 'Doctor',
                    },
                ],
            },
            {
                url: `http://localhost:8000/api/absences/?start=${moment().weekday(1)}&end=${moment().weekday(7)}`,
                method: 'GET',
                status: 200,
                response: [
                    {
                        start: moment().set({ hour: 10, minute: 15 }).toISOString(),
                        end: moment().set({ hour: 11 }).toISOString(),
                        reason: 'test',
                        id: 5,
                    },
                ],
            },
        ],
    },
} as ComponentMeta<typeof Agenda>;

const Template: ComponentStory<typeof Agenda> = (args) => (
    <Agenda {...args} />);
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args

import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Agenda from 'components/doctor-panel/Agenda/agenda';

const absEvents = [
    {
        title: 'Vacance',
        start: '2022-04-04T08:00:00+00:00',
        end: '2022-04-04T08:30:00+00:00',
        extendedProps: {
            data: {
                start: '2022-04-04T08:00:00+00:00',
                end: '2022-04-04T08:30:00+00:00',
                id: 1,
                reason: 'Vacance',
            },
            type: 'abs',
        },
    },
];

const rdvEvents = [
    {
        title: 'Pierre Ninet',
        start: '2022-04-04T09:15:00+00:00',
        end: '2022-04-04T09:45:00+00:00',
        extendedProps: {
            data: {
                start: '2022-04-04T09:15:00+00:00',
                end: '2022-04-04T09:45:00+00:00',
                id: 1,
                comment: 'Patient récurrent',
                patient: { pseudo: 'Pierre Ninet', id: 1 },
                confirm: false,
                takeBy: 'Doctor',
            },
            type: 'rdv',
        },
    },
    {
        title: 'Michel Drucker',
        start: '2022-04-04T08:45:00+00:00',
        end: '2022-04-04T09:15:00+00:00',
        extendedProps: {
            data: {
                start: '2022-04-04T08:45:00+00:00',
                end: '2022-04-04T09:15:00+00:00',
                id: 2,
                comment: '',
                patient: { pseudo: 'Michel Drucker', id: 2 },
                confirm: true,
                takeBy: 'Patient',
            },
            type: 'rdv',
        },
    },
];

export default {
    title: 'Agenda',
    component: Agenda,
} as ComponentMeta<typeof Agenda>;

const Template: ComponentStory<typeof Agenda> = (args) => (
    <Agenda {...args} />);
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args

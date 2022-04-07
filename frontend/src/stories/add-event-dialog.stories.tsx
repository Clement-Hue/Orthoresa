import { ComponentMeta, ComponentStory } from '@storybook/react';
import AddEventDialog from 'components/doctor-panel/agenda/dialogs/add-event-dialog';
import React from 'react';

export default {
    title: 'AddEventDialog',
    component: AddEventDialog,
    parameters: {
        mockData: [
            {
                url: 'http://localhost:8000/api/patients?is_active=true/',
                method: 'GET',
                status: 200,
                response: [
                    {
                        id: 1,
                        firstname: 'Pierre',
                        lastname: 'Ninet',
                        isActive: true,
                        email: 'pierre@hotmail.fr',
                        pseudo: 'Pierre Ninet',
                        rdvDuration: 1800,
                    },
                    {
                        id: 2,
                        firstname: 'Chloé',
                        lastname: 'Rami',
                        isActive: true,
                        email: 'chloe@hotmail.fr',
                        pseudo: 'Chloé Rami',
                        rdvDuration: 1800,
                    },
                ],
            },
        ],
    },
} as ComponentMeta<typeof AddEventDialog>;

const Template: ComponentStory<typeof AddEventDialog> = (args) => <AddEventDialog {...args} />;
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
Default.args = {
    open: true,
    start: '2017-05-24T10:30',
    end: '2017-05-24T11:45',
};

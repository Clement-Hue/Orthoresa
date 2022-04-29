import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import EditRendezVousDialog from 'components/doctor-panel/agenda/dialogs/edit-rendez-vous-dialog';

export default {
    title: 'EditRendezVousDialog',
    component: EditRendezVousDialog,
} as ComponentMeta<typeof EditRendezVousDialog>;

const Template: ComponentStory<typeof EditRendezVousDialog> = (args) => (
    <EditRendezVousDialog {...args} />);
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
Default.args = {
    open: true,
    rdv: {
        start: '2021-05-24T10:30',
        end: '2021-05-24T11:45',
        id: 1,
        comment: 'Patient recurrent',
        patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
        confirm: false,
        takeBy: 'Doctor',
    },
};

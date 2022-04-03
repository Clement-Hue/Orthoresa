import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import EditAbsenceDialog from 'components/doctor-panel/Agenda/dialogs/edit-absence-dialog';

export default {
    title: 'EditAbsenceDialog',
    component: EditAbsenceDialog,
} as ComponentMeta<typeof EditAbsenceDialog>;

const Template: ComponentStory<typeof EditAbsenceDialog> = (args) => (
    <EditAbsenceDialog {...args} />);
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
Default.args = {
    open: true,
    abs: {
        start: '2021-05-24T10:30',
        end: '2021-05-24T11:45',
        id: 1,
        reason: 'vacance',
    },
};

import { ComponentMeta, ComponentStory } from '@storybook/react';
import AddEventDialog from 'components/doctor-panel/agenda/dialogs/add-event-dialog';
import React from 'react';
import CreatePatientDialog from 'components/doctor-panel/patient-list/create-patient-dialog';

export default {
    title: 'CreatePatientDialog',
    component: CreatePatientDialog,
} as ComponentMeta<typeof AddEventDialog>;

const Template: ComponentStory<typeof CreatePatientDialog> = (args) => (
    <CreatePatientDialog {...args} />);
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args

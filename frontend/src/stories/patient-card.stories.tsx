import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import PatientCard from 'components/doctor-panel/patient-list/patient-card/patient-card';

export default {
    title: 'PatientCard',
    component: PatientCard,
} as ComponentMeta<typeof PatientCard>;

const Template: ComponentStory<typeof PatientCard> = (args) => (
    <div style={{ padding: 20 }}>
        <PatientCard {...args} />
    </div>
);
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args

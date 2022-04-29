import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import PatientCard from 'components/doctor-panel/patient-list/patient-information/patient-card';
import RendezVousCard from 'components/doctor-panel/patient-list/patient-information/rendez-vous-card';

export default {
    title: 'PatientInfo',
    component: PatientCard,
} as ComponentMeta<typeof PatientCard>;

const Template: ComponentStory<typeof PatientCard> = (args) => (
    <div style={{
        padding: 20, display: 'flex', flexDirection: 'column', gap: 50,
    }}
    >
        <PatientCard {...args} />
        <RendezVousCard patientId={1} />
    </div>
);
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args

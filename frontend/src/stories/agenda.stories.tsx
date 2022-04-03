import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Agenda from 'components/doctor-panel/Agenda/agenda';

export default {
    title: 'Agenda',
    component: Agenda,
} as ComponentMeta<typeof Agenda>;

const Template: ComponentStory<typeof Agenda> = (args) => (
    <Agenda {...args} />);
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args

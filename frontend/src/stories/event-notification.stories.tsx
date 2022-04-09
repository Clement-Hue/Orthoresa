import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import { EventNotification } from '#share';

export default {
    title: 'EventNotification',
    component: EventNotification,
} as ComponentMeta<typeof EventNotification>;

const Template: ComponentStory<typeof EventNotification> = (args) => (
    <EventNotification {...args} />);
export const Default = Template.bind({});

Default.args = {
    open: true,
};

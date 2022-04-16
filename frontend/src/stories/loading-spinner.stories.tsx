import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import { LoadingSpinner } from '#share';

export default {
    title: 'LoadingSpinner',
    component: LoadingSpinner,
} as ComponentMeta<typeof LoadingSpinner>;

const Template: ComponentStory<typeof LoadingSpinner> = (args) => (
    <LoadingSpinner {...args} />
);
export const Default = Template.bind({});

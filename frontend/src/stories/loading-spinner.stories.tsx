import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import { LoadingSpinner } from '#share';

export default {
    title: 'LoadingSpinner',
    component: LoadingSpinner,
} as ComponentMeta<typeof LoadingSpinner>;

const Template: ComponentStory<typeof LoadingSpinner> = (args) => (
    <div style={{
        width: '100%',
        height: '300px',
        borderColor: 'black',
        borderStyle: 'solid',
    }}
    >
        <LoadingSpinner {...args} />
    </div>
);
export const Default = Template.bind({});

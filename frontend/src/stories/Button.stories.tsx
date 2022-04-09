import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { FormButton } from '#share';

// More on default export: https://storybook.js.org/docs/react/writing-stories/introduction#default-export
export default {
    title: 'Button',
    component: FormButton,
    // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
    argTypes: {
        backgroundColor: { control: 'color' },
    },
} as ComponentMeta<typeof FormButton>;

// More on component templates: https://storybook.js.org/docs/react/writing-stories/introduction#using-args
const Template: ComponentStory<typeof FormButton> = (args) => (
    <FormButton {...args}>Bouton </FormButton>);

export const Primary = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
Primary.args = {
    color: 'primary',
};
export const Secondary = Template.bind({});
Secondary.args = {
    color: 'secondary',
};

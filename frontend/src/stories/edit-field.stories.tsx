import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import { EditField } from '#share';

export default {
    title: 'EditField',
    component: EditField,
} as ComponentMeta<typeof EditField>;

const Template: ComponentStory<typeof EditField> = (args) => <EditField {...args} />;
export const Default = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args

Default.args = {
    placeholder: 'Entrer votre nom',
    initValue: 'Pierre',
    edit: false,
};

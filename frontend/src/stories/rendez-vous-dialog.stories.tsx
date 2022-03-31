import { ComponentMeta, ComponentStory } from '@storybook/react';
import RendezVousDialog from 'components/doctor-panel/Agenda/rendez-vous-dialog';
import React from 'react';

export default {
    title: 'RendezVousDialog',
    component: RendezVousDialog,
} as ComponentMeta<typeof RendezVousDialog>;

const Template: ComponentStory<typeof RendezVousDialog> = (args) => <RendezVousDialog {...args} />;
export const Dialog = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
Dialog.args = {
    open: true,
};

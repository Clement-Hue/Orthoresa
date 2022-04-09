import { ComponentMeta, ComponentStory } from '@storybook/react';
import React, { ReactNode, useState } from 'react';
import { Button, EventNotification, EventNotificationStack } from '#share';

export default {
    title: 'EventNotification',
    component: EventNotification,
} as ComponentMeta<typeof EventNotification>;

const Template: ComponentStory<typeof EventNotification> = (args) => {
    const [notif, setNotif] = useState<ReactNode[]>([]);
    const addNotification = () => { setNotif((o) => [...o, null]); };
    return (
        <>
            <Button onClick={addNotification}>
                Ajout notification
            </Button>
            <EventNotificationStack>
                {notif.map((v, index) => (
                    <EventNotification
                        {...args}
                        onClose={() => setNotif(
                            (o) => o.filter((r, i) => i !== index),
                        )}
                    />
                ))}
            </EventNotificationStack>
        </>
    );
};
export const Default = Template.bind({});

Default.args = {
    open: true,
};

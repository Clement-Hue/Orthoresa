import { ComponentMeta, ComponentStory } from '@storybook/react';
import React, { ReactNode, useState } from 'react';
import {
    Button, EventNotification, EventNotificationStack, EventBody, EventTitle,
} from '#share';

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
                    >
                        <EventTitle>
                            Titre de la notification
                        </EventTitle>
                        <EventBody>
                            It is a long established fact that a reader will be distracted by the
                            readable content of a page when looking at its layout.
                            The point of using Lorem Ipsum is that it has a more-or-less normal
                            distribution of letters, as opposed to using 'Content here,
                            content here', making it look like readable English.
                        </EventBody>
                    </EventNotification>
                ))}
            </EventNotificationStack>
        </>
    );
};
export const Default = Template.bind({});

Default.args = {
    open: true,
};

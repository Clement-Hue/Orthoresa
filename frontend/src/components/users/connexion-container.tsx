import React, { useState } from 'react';
import {
    Button, Dialog, Tab,
} from '@material-ui/core';
import { Person, PersonAdd } from '@material-ui/icons';
import { TabContext, TabPanel, TabList } from '@material-ui/lab';
import { SubscriptionDialogContainer, LoginDialogContainer } from './SousModal';

const ConnexionContainer: React.FC<{}> = () => {
    const [show, setShow] = useState(false);
    const [hiddenTab, setHiddenTab] = useState(false);
    const [tab, setTab] = useState('0');
    /**
     * Permet de basculer du modal connexion et inscription lors du clique sur le tab
     */
    const handleChangeTab = (event: React.ChangeEvent<{}>, t: string) => {
        setTab(t);
    };

    const closeModal = () => setShow(false);
    const hideTab = () => setHiddenTab(true);
    const showModal = () => {
        setShow(true);
        setTab('0');
        setHiddenTab(false);
    };

    return (
        <>
            <Button
                style={{ backgroundColor: '#ff4000' }}
                variant="contained"
                color="primary"
                onClick={showModal}
            >
                Connexion
            </Button>

            <Dialog
                open={show}
                fullWidth
                maxWidth="xs"
                onClose={() => setShow(false)}
            >
                <TabContext value={tab}>
                    <TabList
                        onChange={handleChangeTab}
                        hidden={hiddenTab}
                        variant="fullWidth"
                        indicatorColor="secondary"
                        style={{ minHeight: 75 }}
                        textColor="secondary"
                        aria-label="connexion tab"
                    >
                        <Tab icon={<Person />} label="Connexion" value="0" />
                        <Tab icon={<PersonAdd />} label="Inscription" value="1" />
                    </TabList>
                    <TabPanel value="0">
                        <LoginDialogContainer
                            hiddenTab={hideTab}
                            handleClose={closeModal}
                        />
                    </TabPanel>
                    <TabPanel value="1">
                        <SubscriptionDialogContainer
                            hiddenTab={hideTab}
                            handleClose={closeModal}
                        />
                    </TabPanel>
                </TabContext>
            </Dialog>
        </>
    );
};

export default ConnexionContainer;

import React, { useState } from 'react';
import {
    Button, Dialog, Tab, Tabs,
} from '@material-ui/core';
import { Person, PersonAdd } from '@material-ui/icons';
import { LoginDialog, InscriptionContainer, ResetPasswordDialog } from './SousModal';

export enum ConnexionModal {
    LOGIN,
    INSCRIPTION,
    RESET_PASSWORD
}

const ConnexionContainer: React.FC<{}> = () => {
    const [modal, setModal] = useState(ConnexionModal.LOGIN);
    const [show, setShow] = useState(false);
    const [hiddenTab, setHiddenTab] = useState(false);
    const [tab, setTab] = useState(0);
    /**
     * Permet de basculer du modal connexion et inscription lors du clique sur le tab
     */
    const handleChangeTab = (event: React.ChangeEvent<{}>, t: number) => {
        if (t === 0) setModal(ConnexionModal.LOGIN);
        else if (t === 1) setModal(ConnexionModal.INSCRIPTION);
        setTab(t);
    };
    const changeModal = (m: ConnexionModal) => setModal(m);
    const closeModal = () => setShow(false);
    const hideTab = () => setHiddenTab(true);
    const showModal = () => {
        setShow(true);
        setModal(ConnexionModal.LOGIN);
        setTab(0);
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
                <Tabs
                    value={tab}
                    onChange={handleChangeTab}
                    hidden={hiddenTab}
                    variant="fullWidth"
                    indicatorColor="secondary"
                    style={{ minHeight: 75 }}
                    textColor="secondary"
                    aria-label="connexion tab"
                >
                    <Tab icon={<Person />} label="Connexion" />
                    <Tab icon={<PersonAdd />} label="Inscription" />
                </Tabs>
                {{
                    [ConnexionModal.LOGIN]: <LoginDialog
                        changeModal={changeModal}
                    />,
                    [ConnexionModal.INSCRIPTION]: <InscriptionContainer
                        hiddenTab={hideTab}
                        handleClose={closeModal}
                    />,
                    [ConnexionModal.RESET_PASSWORD]: <ResetPasswordDialog
                        hiddenTab={hideTab}
                        handleClose={closeModal}
                    />,
                }[modal] }
            </Dialog>
        </>
    );
};

export default ConnexionContainer;

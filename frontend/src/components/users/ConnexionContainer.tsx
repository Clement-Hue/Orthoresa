import React, { Component } from 'react';
import {
    Button, Dialog, Tab, Tabs,
} from '@material-ui/core';
import { Person, PersonAdd } from '@material-ui/icons';
import { LoginDialog, InscriptionContainer, ResetPasswordDialog } from './SousModal';

export enum ConnexionModal {
    CONNEXION = 'connexion',
    INSCRIPTION = 'inscription',
    RESET_PASSWORD = 'resetPassword'
}

class ConnexionContainer extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            show: false,
            modal: ConnexionModal.CONNEXION,
            tab: 0,
            hiddenTab: false,
        };
        this.hiddeTab = this.hiddeTab.bind(this);
        this.showModal = this.showModal.bind(this);
        this.handleChangeTab = this.handleChangeTab.bind(this);
        this.handleClose = this.handleClose.bind(this);
        this.handleShow = this.handleShow.bind(this);
    }

    /**
     * Permet de basculer du modal connexion et inscription lors du clique sur le tab
     */
    handleChangeTab(event: React.ChangeEvent<{}>, tab: number) {
        let modal;
        if (tab === 0) modal = ConnexionModal.CONNEXION;
        else if (tab === 1) modal = ConnexionModal.INSCRIPTION;
        if (modal) this.setState({ modal, tab });
    }

    /**
     * Définie le modal à afficher
     * @param {str} modalNameœ: nom du modal à afficher selon l'énum SOUS_MODAL
     */
    showModal(modal: ConnexionModal) { this.setState({ modal }); }

    handleShow() {
        this.setState({
            hiddenTab: false, tab: 0, modal: ConnexionModal.CONNEXION, show: true,
        });
    }

    /**
     * Permet de cacher le tab de navigation entre connexion et inscription
     */
    hiddeTab() { this.setState({ hiddenTab: true }); }

    handleClose() { this.setState({ show: false }); }

    render() {
        const {
            show, modal, tab, hiddenTab,
        } = this.state;
        return (
            <>
                <Button
                    style={{ backgroundColor: '#ff4000' }}
                    variant="contained"
                    color="primary"
                    onClick={this.handleShow}
                >
                    Connexion
                </Button>

                <Dialog
                    open={show}
                    fullWidth
                    maxWidth="xs"
                    onClose={this.handleClose}
                    aria-labelledby="form-dialog-title"
                >
                    <Tabs
                        value={tab}
                        onChange={this.handleChangeTab}
                        hidden={hiddenTab}
                        variant="fullWidth"
                        indicatorColor="secondary"
                        style={{ minHeight: 75 }}
                        textColor="secondary"
                        aria-label="icon label tabs example"
                    >
                        <Tab icon={<Person />} label="Connexion" />
                        <Tab icon={<PersonAdd />} label="Inscription" />
                    </Tabs>
                    {{
                        [ConnexionModal.CONNEXION]: <LoginDialog
                            showModal={this.showModal}
                        />,
                        [ConnexionModal.INSCRIPTION]: <InscriptionContainer
                            hiddenTab={this.hiddeTab}
                            handleClose={this.handleClose}
                        />,
                        [ConnexionModal.RESET_PASSWORD]: <ResetPasswordDialog
                            hiddenTab={this.hiddeTab}
                            handleClose={this.handleClose}
                        />,
                    }[modal] }
                </Dialog>
            </>
        );
    }
}

interface State {
    show: boolean,
    modal: ConnexionModal,
    tab: number,
    hiddenTab: boolean,
}

export default ConnexionContainer;

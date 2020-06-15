import React, { Component } from 'react';
import {
    Button, Dialog, Tab, Tabs,
} from '@material-ui/core';
import { Person, PersonAdd } from '@material-ui/icons';
import { Connexion, Inscription, ResetPassword } from './SousModal';


class ConnexionContainer extends Component {
    constructor() {
        super();
        this.state = {
            show: false,
            modalName: 'connexion',
            tab: 0,
            hidenTab: false,
        };
        this.switchModal = this.switchModal.bind(this);
        this.hideTab = this.hideTab.bind(this);
        this.showModal = this.showModal.bind(this);
        this.handleChangeTab = this.handleChangeTab.bind(this);
        this.handleClose = this.handleClose.bind(this);
        this.handleShow = this.handleShow.bind(this);
    }

    /**
     * Permet de basculer du modal connexion et inscription lors du clique sur le tab
     */
    handleChangeTab(event, tab) {
        let modalName = '';
        if (tab === 0) modalName = 'connexion';
        else if (tab === 1) modalName = 'inscription';
        this.setState({
            modalName,
            tab,
        });
    }

    switchModal({ modal }) {
        return (
            <>
                {{
                    connexion: <Connexion
                        showModal={this.showModal}
                        handleClose={this.handleClose}
                    />,
                    inscription: <Inscription
                        hiddenTab={this.hideTab}
                        handleClose={this.handleClose}
                    />,
                    resetPassword: <ResetPassword
                        hidenTab={this.hideTab}
                        handleClose={this.handleClose}
                    />,
                }[modal] }
            </>
        );
    }

    /**
     * Définie le modal à afficher
     * @param {str} modalNameœ: nom du modal à afficher selon l'énum SOUS_MODAL
     */
    showModal(modalName) {
        this.setState({
            modalName,
        });
    }

    handleClose() {
        this.setState({ show: false });
    }

    handleShow() {
        this.setState({
            hidenTab: false, tab: 0, modalName: 'connexion', show: true,
        });
    }

    /**
     * Permet de cacher le tab de navigation entre connexion et inscription
     */
    hideTab() {
        this.setState({
            hidenTab: true,
        });
    }


    render() {
        const {
            show, modalName, tab, hidenTab,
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
                        hidden={hidenTab}
                        variant="fullWidth"
                        indicatorColor="secondary"
                        style={{ minHeight: 75 }}
                        textColor="secondary"
                        aria-label="icon label tabs example"
                    >
                        <Tab icon={<Person />} label="Connexion" />
                        <Tab icon={<PersonAdd />} label="Inscription" />
                    </Tabs>
                    <this.switchModal modal={modalName} />
                </Dialog>
            </>
        );
    }
}

export default ConnexionContainer;

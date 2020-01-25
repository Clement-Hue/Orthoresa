import React, { Component } from 'react';
import {Button,Modal } from 'react-bootstrap';
import Connexion from "./SousModal/Connexion";
import Inscription from "./SousModal/Inscription";
import ResetPassword from "./SousModal/ResetPassword";


class ConnectModal extends Component{
    constructor(){
        super()
        this.state = {
            show:false,
            modalName:'connexion'
        }
        this.SOUS_MODAL = {
            connexion: <Connexion showModal={this.showModal}/>,
            inscription:  <Inscription handleClose= {this.handleClose}/> ,
            resetPassword: <ResetPassword />
        }
    }


    /**
     * Définie le modal à afficher
     * @param modalNameœ: nom du modal à afficher selon l'énum SOUS_MODAL
     */
    showModal = (modalName) => {
        this.setState({
            modalName,
        })
    }

    switchModal = ({modal}) =>{
        return (
            <>{this.SOUS_MODAL[modal]}</>
        );
    }


    handleClose = () => this.setState({show:false});
    handleShow = () => this.setState({modalName:'connexion',show:true});

    render(){
        const {show} = this.state
        const {modalName} = this.state
        return(
            <>
            <Button variant="primary" onClick={this.handleShow}>
                Connexion
            </Button>

            <Modal show={show} onHide={this.handleClose} animation={true}>
                <this.switchModal modal={modalName}/>
            </Modal>
            </>
        )
    }
} 

export default ConnectModal;
import React, { Component } from 'react';
import {Button, Dialog} from "@material-ui/core"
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
     * @param {str} modalNameœ: nom du modal à afficher selon l'énum SOUS_MODAL
     */
    showModal = (modalName) => {
        this.setState({
            modalName,
        })
    }

    switchModal = ({modal}) =>(
        <>{this.SOUS_MODAL[modal]}</>
    )


    handleClose = () => this.setState({show:false});
    handleShow = () => this.setState({modalName:'connexion',show:true});

    render(){
        const {show, modalName} = this.state
        return(
            <>
            <Button variant="contained" color="primary" onClick={this.handleShow}>
                Connexion
            </Button>

            <Dialog  
                open={show} 
                fullWidth maxWidth="xs"
                onClose={this.handleClose} 
                aria-labelledby="form-dialog-title">
                <this.switchModal  modal={modalName}/>
            </Dialog>
            </>
        )
    }
} 

export default ConnectModal;
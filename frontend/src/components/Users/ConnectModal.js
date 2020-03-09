import React, { Component } from 'react';
import {Button, Dialog,Tab,Tabs} from "@material-ui/core"
import Connexion from "./SousModal/Connexion";
import Inscription from "./SousModal/Inscription";
import ResetPassword from "./SousModal/ResetPassword";
import {PersonAdd,Person} from "@material-ui/icons"


class ConnectModal extends Component{
    constructor(){
        super()
        this.state = {
            show:false,
            modalName:'connexion',
            tab:0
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
     handleChangeModal = (event, tab) => {
         let modalName = ""
         switch(tab){
             case 0:
                modalName = "connexion";
                break;
            case 1:
                modalName = "inscription";
                break;
         }
         this.setState({
             modalName,
             tab
         })
      };


    handleClose = () => this.setState({show:false});
    handleShow = () => this.setState({modalName:'connexion',show:true});

    render(){
        const {show, modalName,tab} = this.state
        return(
            <>
            <Button style={{backgroundColor: "#ff4000"}} variant="contained" color="primary" onClick={this.handleShow}>
                Connexion
            </Button>

            <Dialog  
                open={show} 
                fullWidth maxWidth="xs"
                onClose={this.handleClose} 
                aria-labelledby="form-dialog-title">
                <Tabs
                    value={tab}
                    onChange={this.handleChangeModal}
                    hidden={modalName === "resetPassword"}
                    variant="fullWidth"
                    indicatorColor="secondary"
                    style={{minHeight:75}}
                    textColor="secondary"
                    aria-label="icon label tabs example"
                >
                    <Tab icon={<Person />} label="Connexion" />
                    <Tab icon={<PersonAdd />} label="Inscription" />
                </Tabs>
                <this.switchModal  modal={modalName}/>
            </Dialog>
            </>
        )
    }
} 

export default ConnectModal;
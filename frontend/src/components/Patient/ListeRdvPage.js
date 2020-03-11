import React, { Component } from 'react';
import { withStyles } from "@material-ui/core/styles";
import {Spinner, Modal,Table} from 'react-bootstrap';
import {CircularProgress,Typography,AppBar,Toolbar,
    Dialog, Button , Container } from "@material-ui/core"
import {Close} from "@material-ui/icons"
import PrendreRdv from "./PrendreRdv"
import moment from 'moment'
import axiosAuth from "../Axios"
import 'moment/locale/fr';

const styles = theme => ({
    appBar: {
        position: 'relative',
        marginBottom: theme.spacing(4)
    },
    button: {
        backgroundColor: "#cc7000",
        borderRadius:15,
        "&:disabled": {
            backgroundColor: "#FF8C00"
        },
        "&:hover":{
            backgroundColor: "#ffa333"
        }
    },
})

class ListeRdvPage extends Component 
{
    constructor(){
        super()
        this.state = {
            liste_futurRdv: [],
            openModal: false
        }
    }



    /**
     *  Annule un rendez-vous, et réaffiche la liste des rendez-vous et horaire mis à jour 
     * @param {int} rdv_id: id du rendez-vous à annuler
     */
    Annule_Rendez_vous (rdv_id) {
        if (!confirm(`Êtes-vous sûr de vouloir annuler ce rendez-vous ?`))
            return
        this.setState({loading:true, rdv_id_annule: rdv_id})
        axiosAuth.delete(`/calendrier/rendez_vous/${rdv_id}/annulation/`)
            .then(response => {
                // Suppression du rendez-vous de la liste
                let index = this.state.liste_futurRdv.findIndex(rdv => rdv.id == rdv_id);
                let liste_futurRdv = [...this.state.liste_futurRdv];
                liste_futurRdv.splice(index,1);
                this.setState({
                    liste_futurRdv,
                    loading:false
                })
            })
            .catch(error => {
                this.setState({
                    loading:false
                })
                if (error.response.data.annulation !== undefined)
                    alert("Vous ne pouvez annuler un rendez-vous confirmé par votre orthophoniste moins de 48h avant.\nVeuillez contacter directement votre orthophoniste.")
            })
    }

    /**
     * Liste des rendez-vous que le patient a déjà avec son orthophoniste dans les jours qui 
     * viennent
     */
    load_listeFutureRdv (){
        axiosAuth.get("/calendrier/rendez_vous/")
            .then(response => {
                this.setState({
                    liste_futurRdv: response.data
                })
            })
            .catch(error => {
                console.log(error)
            })
    }

    /**
     * Ajoute le nouveau rendez-vous juste pris à la liste
     */
    handleNewRdv = (new_rdv) => {
        const liste_futurRdv = [...this.state.liste_futurRdv,new_rdv]
        this.setState({
            liste_futurRdv
        })
    }

    handleOpenModal = () => {
        this.setState({
            openModal:true
        })
    }

    handleCloseModal = () => {
        this.setState({
            openModal: false
        })
    }


    listeRdvEnCour = () => {
        const {liste_futurRdv} = this.state
        return (
        <Table striped bordered hover size="sm">
            <thead>
                <tr>
                    <th>Rendez-vous</th>
                    <th>Statut</th>
                </tr>
            </thead>
            <tbody>
                {liste_futurRdv.map(rdv => (
                <tr key={rdv.id}>
                    <td>
                        {moment(rdv.debut).format("DD MMMM à HH:mm")} 
                    </td>
                    <td>
                        {rdv.confirme ?
                            <div className="text-success"> Confirmé</div> 
                            : <div className="text-warning"> Non confirmé</div> 
                        }
                    </td>
                    <td>
                    {(this.state.rdv_id_annule == rdv.id && this.state.loading)?
                        <Button color="secondary" variant="contained" disabled>
                            <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true"  />
                                Annulation...
                        </Button>
                        :
                        <Button color="secondary" value={rdv.id} variant="contained"  onClick={this.Annule_Rendez_vous.bind(this,rdv.id)}>
                            Annuler
                        </Button>
                        }
                    </td>
                </tr>
                ))}
            </tbody>
        </Table>
        )
    }

    componentDidMount(){
        this.load_listeFutureRdv()
    }

  render()
  {
    const {classes} = this.props
    const {openModal} = this.state
    return ( 
        <>
        <Dialog fullScreen open={openModal} onClose={this.handleCloseModal}>
            <AppBar className={classes.appBar}>
                <Toolbar>
                    <Button  onClick={this.handleCloseModal} startIcon={<Close/>}>
                        Annuler
                    </Button>
                </Toolbar>
            </AppBar>
            
            <PrendreRdv new_rdv={this.handleNewRdv} handleClose={this.handleCloseModal}/>

        </Dialog>
        <Container maxWidth="sm">
            <this.listeRdvEnCour/>
            <Button variant="contained" className={classes.button} onClick={this.handleOpenModal}> Prendre un rendez-vous</Button>
        </Container>
        </>
    );
  }
}

export default withStyles(styles)(ListeRdvPage);
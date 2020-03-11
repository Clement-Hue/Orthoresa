import React, { Component } from 'react';
import { withStyles } from "@material-ui/core/styles";
import {Spinner, Modal,Table} from 'react-bootstrap';
import {CircularProgress,Typography,Stepper, Step ,StepLabel , Button , Container } from "@material-ui/core"
import moment from 'moment'
import axiosAuth from "../Axios"
import 'moment/locale/fr';

const styles = theme => ({

})

class ListeRdvPage extends Component 
{
    constructor(){
        super()
        this.state = {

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
                // Met à jour les horaires
                if (this.state.date !== undefined)
                    this.load_listeHoraire(this.state.date)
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

    }

  render()
  {
    const {classes} = this.props
    return ( <>
        <this.listeRdvEnCour/>
        </>
    );
  }
}

export default withStyles(styles)(ListeRdvPage);
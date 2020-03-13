import React, { Component } from 'react';
import {Modal,Form } from 'react-bootstrap';
import {DialogActions, DialogContent, FormControl,Input,
    InputLabel, Button, FormGroup, FormControlLabel, Switch,
    CircularProgress,Select, MenuItem  } from "@material-ui/core"
import { withStyles } from "@material-ui/core/styles";
import Alert from '@material-ui/lab/Alert'
import moment from 'moment';
import axiosAuth from  "Components/Axios"
import {errorMessage} from "../handleError"

const styles = theme  => ({
    tabs:{
        color:"#be6b02"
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
    }
})


class AbsenceModal extends Component {
    constructor(props)
    {
        super(props)
        this.state = {
            dateDebut : this.props.dateDebut, 
            heureDebut: this.props.heureDebut, 
            dateFin:  this.props.dateFin,
            heureFin: this.props.heureFin,
            raison: '',
            errors:[]
        }
    }

    /**
     * Créer une absence dans la base de donnée ou émet une erreur en cas de chevauchement
     * @param  {} data: donnée à envoyé à la Base de donnée
     */
    Create_Absence(data){
        axiosAuth.post("/ortho/absence/create/",data )
        .then(response => {
            var new_abs = response.data;
            this.props.new_event(new_abs,"abs");
            this.props.closeModal();
        }).catch(error => {
            this.setState({errors: errorMessage(error.response.data)});
        });
    }

    /**
     * Gére l'envoie du formulaire, émet une erreur si le début est après la fin ou
     * créer les datas a envoyer ensuite à la base de déonne
     */
    handleSubmit = () => {
        var startDateTime = moment(this.state.dateDebut +' ' + this.state.heureDebut).toDate()
        var endDateTime = moment(this.state.dateFin +' ' + this.state.heureFin).toDate()
        var errors = []
        if (startDateTime >= endDateTime)
            errors.push('Veuillez saisir des dates correctes')
        if(errors.length > 0){
            this.setState({
                errors : errors
            })
        }else {
            let data  = {debut: startDateTime, fin: endDateTime,raison:this.state.raison}
            this.Create_Absence(data)
        }
    }

    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */
    handleInputChange = (e) =>{
        e.preventDefault()
        this.setState({
            [e.target.name] : e.target.value
        })
    }


    render(){
        const {dateDebut,heureDebut,dateFin,heureFin} = this.state
        const {errors} = this.state
        const {classes} = this.props
        return(
            <>
            <DialogContent>
            <form noValidate>
                {errors.map(error => (
                    <Alert severity="error" key={error}>{error}</Alert>
                ))}
                    <Form.Group controlId="debutID">
                        <Form.Label> Date de début</Form.Label>
                        <Form.Control type="date" name='dateDebut' defaultValue= {dateDebut} onChange={this.handleInputChange}/>
                    </Form.Group>
                    <Form.Group controlId="debutID">
                        <Form.Label> Heure de début</Form.Label>
                        <Form.Control type="time" name='heureDebut' defaultValue={heureDebut} onChange={this.handleInputChange} />
                    </Form.Group>

                    <Form.Group controlId="finID">
                        <Form.Label> Date de fin</Form.Label>
                        <Form.Control type="date" name='dateFin' defaultValue = {dateFin}  onChange={this.handleInputChange}/>
                    </Form.Group>
                    <Form.Group controlId="finID">
                        <Form.Label> Heure de fin</Form.Label>
                        <Form.Control type="time" name='heureFin' defaultValue = {heureFin}  onChange={this.handleInputChange}/>
                    </Form.Group>
                    <Form.Group controlId="raisonID">
                        <Form.Label> Raison (Optionnel)</Form.Label>
                        <Form.Control type="text" name='raison' placeholder="Entrez une raison d'absence" onChange={this.handleInputChange} />
                    </Form.Group>

                </form>
            </DialogContent>
            <DialogActions>
                <Button className={classes.button} variant="contained" onClick={this.handleSubmit}>
                    Ajouter 
                </Button>
            </DialogActions>
            </>
        )
    }

}

export default withStyles(styles)(AbsenceModal);
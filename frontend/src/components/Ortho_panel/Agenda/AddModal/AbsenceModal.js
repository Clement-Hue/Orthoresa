import React, { Component } from 'react';
import {DialogActions, DialogContent, FormControl,Input,
    InputLabel, Button } from "@material-ui/core"
import { withStyles } from "@material-ui/core/styles";
import Alert from '@material-ui/lab/Alert'
import moment from 'moment';
import axiosAuth from  "Components/Axios"
import {errorMessage} from "../handleError"

const styles = theme  => ({
    tabTitle:{
        fontSize: 12,
        color:"#be6b02",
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
    input:{
        width: "50%"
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
     * Enregistre l'absence lorsqu'on appuie sur Entré
     */
    handleKeyPress = (event) => {
        if (event.key === "Enter"){
            event.preventDefault()
            this.handleSubmit()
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
        const {dateDebut,heureDebut,dateFin,heureFin, raison} = this.state
        const {errors} = this.state
        const {classes} = this.props
        return(
            <>
            <DialogContent onKeyPress={this.handleKeyPress}>
            <form noValidate>
                {errors.map(error => (
                    <Alert severity="error" key={error}>{error}</Alert>
                ))}
                    <FormControl  margin="dense" className={classes.input}  >
                        <InputLabel htmlFor="date-debut-input">Date de début</InputLabel>
                            <Input 
                            name="dateDebut"
                            type="date" 
                            id="date-debut-input" 
                            value={dateDebut}
                            onChange={this.handleInputChange}
                            />
                    </FormControl>

                    <FormControl   margin="dense" className={classes.input}  >
                        <InputLabel htmlFor="date-fin-input">Date de fin</InputLabel>
                            <Input 
                            name="dateFin"
                            type="date" 
                            id="date-fin-input" 
                            value={dateFin}
                            onChange={this.handleInputChange}
                            />
                    </FormControl>

                    <FormControl   margin="dense"  className={classes.input}  >
                        <InputLabel htmlFor="heureDebut-input">Heure de début</InputLabel>
                        <Input 
                        name="heureDebut"
                        type="time" 
                        id="heureDebut-input" 
                        value={heureDebut}
                        onChange={this.handleInputChange}
                        />
                    </FormControl>

                    <FormControl   margin="dense"  className={classes.input}  >
                        <InputLabel htmlFor="heureFin-input">Heure de fin</InputLabel>
                            <Input 
                            name="heureFin"
                            type="time" 
                            id="heureFin-input" 
                            value={heureFin}
                            onChange={this.handleInputChange}
                            />
                    </FormControl>

                    <FormControl margin="normal" fullWidth>
                        <InputLabel htmlFor="raison-input">Raison (Optionnel</InputLabel>
                            <Input 
                            name="raison"
                            type="text"
                            id="raison-input" 
                            value={raison}
                            onChange={this.handleInputChange}
                            />
                    </FormControl>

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
import React, { Component } from 'react';
import {Button,Modal,Form } from 'react-bootstrap';
import moment from 'moment'
import axiosAuth from "Components/Axios"
import {errorMessage} from "../handleError"
 


export default class Modify_AbsModal extends Component {
    constructor(props)
    {
        super(props)
        this.state = {
          dateDebut : '',
          dateFin: '',
          heureDebut : '',
          heureFin:'',
          raison: '',
          errors : []
        }
    }

    /**
     * Charge l'absence pour pré-remplir le formulaire
     */
    load_absence(){
        axiosAuth.get(`/ortho/absence/${this.props.abs_id}/`)
            .then(response => {
                var abs = response.data
                this.setState({
                    dateDebut:  moment(abs.debut).format('YYYY-MM-DD'),
                    dateFin:  moment(abs.fin).format('YYYY-MM-DD'),
                    heureDebut: moment(abs.debut).format('HH:mm'),
                    heureFin: moment(abs.fin).format('HH:mm'),
                    raison: abs.raison
                })

            }).catch(error => {
                console.log("error",error);
            });
        }

    /**
     * Met à jour l'absence dans la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     */
    Modify_absence(data){
        axiosAuth.put(`/ortho/absence/${this.props.abs_id}/update/` ,data )
            .then(response => {
                var update_abs = response.data;
                this.props.update_event(update_abs,"abs");
                this.props.closeModal();
        }).catch(error => {
            this.setState({errors: errorMessage(error.response.data)})
        });
    }


    /**
     * Gére le formulaire envoie une erreur en cas de début avant fin
     * ou créer les datas à envoyer à la Base de donnée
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
        } else{
            var data = {debut: startDateTime, fin: endDateTime,raison: this.state.raison}
            this.Modify_absence(data)
        }
    }

    /**
     * Supprime l'absence
     */
    handelDelete = () => {
        const {abs_id} = this.props
        axiosAuth.delete(`/ortho/absence/${abs_id}/supprime/`)
            .then(response => {
                this.props.delete_event(abs_id,"abs")
                this.props.closeModal();
            })
    }


    handleInputChange = (e) =>{
        e.preventDefault()
        this.setState({
            [e.target.name] : e.target.value
        })
    }

    componentDidMount(){
        this.load_absence()
    }

    render(){
        const {dateDebut} = this.state
        const {dateFin} = this.state
        const {heureDebut} = this.state
        const {heureFin} = this.state
        const {raison} = this.state
        const {errors} = this.state
        return(
            <>
            <Modal.Header closeButton>
                <Modal.Title> Modifier une absence</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    {errors.map(error => (
                        <div className="alert alert-danger" role="alert" key={error}>{error}</div>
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
                        <Form.Control type="text" name='raison' defaultValue = {raison} placeholder="Entrez une raison d'absence" onChange={this.handleInputChange} />
                    </Form.Group>
                </Form>

            </Modal.Body>
            <Modal.Footer className="justify-content-between">
                <Button variant="danger" onClick={this.handelDelete}> Supprimer </Button>
                <Button variant="success" onClick={this.handleSubmit}> Enregistrer </Button>
            </Modal.Footer>
            </>
        )
    }

}
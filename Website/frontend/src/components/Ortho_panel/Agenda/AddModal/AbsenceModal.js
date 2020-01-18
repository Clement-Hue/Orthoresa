import React, { Component } from 'react';
import {Button,Modal,Form } from 'react-bootstrap';
import { guid } from 'react-agenda';
import moment from 'moment';
import axios from 'axios';
import cookie from 'react-cookies'




export default class AgendaModal extends Component {
    constructor(props)
    {
        super(props)
        this.state = {
            dateDebut : '',
            heureDebut : '',
            dateFin: '',
            heureFin:'',
            errors:[]
        }
    }

    /**
     * Créer une absence dans la base de donnée ou émet une erreur en cas de chevauchement
     * @param  {} data: donnée à envoyé à la Base de donnée
     */
    Create_Absence(data){
        axios.post("/api/ortho/absence/",data )
        .then(response => {
            var newItem = {'abs_id':response.data.id}
            this.props.setItems(newItem)
            this.props.closeModal()

        }).catch(error => {
            this.setState({errors:['Un autre événement est déjà présent à cette date']})
            console.log("error",error);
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
            let data  = {debut: startDateTime, fin: endDateTime}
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


    componentDidMount(){
        this.setState({
            dateDebut : this.props.dateDebut, 
            heureDebut: this.props.heureDebut, 
            dateFin:  this.props.dateFin,
            heureFin: this.props.heureFin
        })
    }

    render(){
        const {dateDebut} = this.state
        const {heureDebut} = this.state
        const {dateFin} = this.state
        const {heureFin} = this.state
        const {errors} = this.state
        return(
            <>

            <Modal.Body>
            <Modal.Title>Ajouter une absence</Modal.Title> 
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
            </Form>

            </Modal.Body>
            <Modal.Footer>
            <Button variant="primary" onClick={this.handleSubmit}>
                Enregistrer 
            </Button>
            </Modal.Footer>
            </>
        )
    }

}
import React, { Component } from 'react';
import {Button,Modal,Form,Spinner } from 'react-bootstrap';
import moment from 'moment'
import axiosAuth from "../../../Axios"
import {errorMessage} from "../handleError"
 

export default class Rendez_vousModal extends Component {
    constructor(props)
    {
        super(props)
        this.state = {
          dateDebut : '',
          heureDebut : '',
          heureFin:'',
          patient : 0,
          commentaire : '',
          list_patient:[],
          confirme: true,
          errors : [],
          loading:false,
        }
    }
    /**
     * Créer un rendez-vous dans la Base de donnée
     * @param  {} data: data a envoyer à la Base de donnée
     */
    Create_Rendez_vous(data){
        this.setState({loading:true})
        axiosAuth.post("/api/ortho/rendez_vous/",data )
            .then(response => {
                var newItem = {"rdv_id":response.data.id}
                this.props.setItems(newItem)
                this.props.closeModal()
    
            }).catch(error => {
                this.setState({
                    errors: errorMessage(error.response.data),
                    loading:false
                })
            });
    }

    /**
     * Charge les patients que l'ortho possède 
     */
    load_Patients(){
        axiosAuth.get("/api/ortho/patient_management/liste_Patient_active/")
            .then(response => {
                this.setState({
                    list_patient:response.data
                })

            }).catch(error => {
                console.log("error",error);
            });
    }
    
    /**
     * Gére le formulaire, envoie une erreur en cas de début avant fin ou de non selection de patient
     * ou parse les datas à envoyer à la Base de donnée
     */
    handleSubmit = () => {
        var errors = []
        if (!this.state.patient)
            errors.push('Veuillez choisir un patient')
        if (moment(this.state.heureDebut,'HH:mm').toDate() >= moment(this.state.heureFin,'HH:mm').toDate())
            errors.push('Veuillez saisir des heures correctes')
        if(errors.length > 0){
            this.setState({
                errors : errors
            })
            return
        }
        let data = {
            debut:  moment(this.state.dateDebut +' ' + this.state.heureDebut).toDate(),
            fin: moment(this.state.dateDebut +' ' + this.state.heureFin).toDate(),
            patient_id: this.state.patient,
            commentaire: this.state.commentaire,
            confirme:  this.state.confirme
            }
        this.Create_Rendez_vous(data)
    }


    
    handleInputChange = (e) =>{
        e.preventDefault()
        this.setState({
            [e.target.name] : e.target.value
        })
    }
    handleInputClick = (e) =>{
        /* change le checkbox pour confirmer le rendez-vous */
        this.setState({
            [e.target.name] : e.target.checked,
        })
    }

    componentDidMount(){
        this.setState({
            dateDebut : this.props.dateDebut, 
            heureDebut: this.props.heureDebut, 
            heureFin: this.props.heureFin
        })
        this.load_Patients()
    }

    render(){
        const {dateDebut} = this.state
        const {heureDebut} = this.state
        const {heureFin} = this.state
        const {commentaire} = this.state
        const {confirme} = this.state
        const {errors} = this.state
        const list_patient = this.state.list_patient.map((patient,key) => {
            return (<option value={patient.id} key={key}> {patient.prenom} {patient.nom} </option>)
        })
        return(
            <>
            <Modal.Body>
                <Modal.Title>Ajouter un rendez vous</Modal.Title>
                <Form>
                    {errors.map(error => (
                        <div className="alert alert-danger" role="alert" key={error}>{error}</div>
                    ))}
                <Form.Group controlId="patientID">
                    <Form.Label> Choix du patient</Form.Label>
                    <Form.Control as="select" multiple  name='patient'  onChange={this.handleInputChange}>
                    {list_patient}
                    </Form.Control>
                </Form.Group>
                <Form.Group controlId="debutID">
                    <Form.Label> Jour</Form.Label>
                    <Form.Control type="date" name='dateDebut' defaultValue= {dateDebut} onChange={this.handleInputChange}/>
                </Form.Group>
                <Form.Group controlId="debutID">
                    <Form.Label> Heure de début</Form.Label>
                    <Form.Control type="time" name='heureDebut' defaultValue={heureDebut} onChange={this.handleInputChange} />
                </Form.Group>
                <Form.Group controlId="finID">
                    <Form.Label> Heure de fin</Form.Label>
                    <Form.Control type="time" name='heureFin' defaultValue = {heureFin}  onChange={this.handleInputChange}/>
                </Form.Group>
                <Form.Group controlId="commentID">
                    <Form.Label className='text-muted'> Commentaire (Optionnel</Form.Label>
                    <Form.Control as="textarea" rows='3'name='commentaire' defaultValue = {commentaire}  onChange={this.handleInputChange}/>
                </Form.Group>
                <Form.Group controlId="validateID">
                    <Form.Check type="checkbox"  label="Confirmer le rendez-vous" name='confirme' defaultChecked= {confirme} id="confirmId" onClick={this.handleInputClick}/>
                </Form.Group>
                </Form>
    
            </Modal.Body>
            <Modal.Footer>
                <div className='row'>
                  {(!confirme) ? "" :  <div className='col text-muted'>Un email sera envoyé au patient</div>}
                  {(this.state.loading && confirme) ? ( 
                    <Button variant="primary" disabled>
                        <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                        Envoie du mail...
                    </Button>
                  ):(
                    <Button variant="primary" onClick={this.handleSubmit}>Enregistrer </Button>
                  )}
                </div>
            </Modal.Footer>
            </>
        )
    }

}
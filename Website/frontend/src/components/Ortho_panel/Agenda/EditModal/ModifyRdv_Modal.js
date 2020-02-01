import React, { Component } from 'react';
import {Button,Modal,Form,Spinner } from 'react-bootstrap';
import moment from 'moment'
import axiosAuth from "../../../Axios"
import {errorMessage} from "../handleError"
 


export default class ModifyRdv_Modal extends Component {
    constructor(props)
    {
        super(props)
        this.propsDateDebut = moment(this.props.dateDebut,'DD MMMM YYYY').format('YYYY-MM-DD')
        this.state = {
            dateDebut : this.propsDateDebut,
            heureDebut: this.props.heureDebut, 
            heureFin: this.props.heureFin,
            patient : this.props.patient,
            commentaire: this.props.commentaire,
            confirme : this.props.confirme,
            commentaire : '',
            errors : [],
            alert_mail: false,
            loading:false
        }
    }

    /**
     * Envoie les modifications du rendez-vous à la Base de donnée
     * @param  {} data: data à envoyer à la Base de donnée
     */
    Modify_Rendez_vous(data){
        this.setState({loading:true})
        axiosAuth.patch("/api/ortho/rendez_vous/" + this.props.rdv_id + "/" ,data )
          .then(response => {
            var newItem = {'rdv_id':response.data.id}
            this.props.setItems(newItem)
            this.props.closeModal()
    
          }).catch(error => {
                this.setState({
                    errors: errorMessage(error.response.data),
                    loading: false
                })
          });
      }


    
    /**
     * Gére l'envoie du formulaire, émet une erreur si le début est avant la fin
     * ou créer les datas à envoyer à la Base de donnée
     */
    handleSubmit = () => {
        var startDateTime = moment(this.state.dateDebut +' ' + this.state.heureDebut).toDate()
        var endDateTime = moment(this.state.dateDebut +' ' + this.state.heureFin).toDate()
        var errors = []
        if (startDateTime >= endDateTime)
            errors.push('Veuillez saisir des heures correctes')
        if(errors.length > 0){
            this.setState({
                errors : errors
            })
        } else {
            var data = {
                'debut':startDateTime, 'fin':endDateTime, 'commentaire':this.state.commentaire,"confirme": this.state.confirme,
            }
            this.Modify_Rendez_vous(data)
        }
    }


    
    /**
     * Met à jour les states du formulaire en cas d'event onChange 
     * @param  {} e
     */
    handleInputChange = (e) =>{
        e.preventDefault()
        if (this.state.confirme === true && (this.propsDateDebut != this.state.dateDebut || this.props.heureDebut != this.state.heureDebut)){
            this.setState({alert_mail:true})
        }
        this.setState({
            [e.target.name] : e.target.value,
        })
    }

    /**
     * Change le state du checkbox "confirmer" et indique qu'un mail sera envoyé
     * @param  {} e
     */
    handleInputClick = (e) =>{
        this.setState({
            [e.target.name] : e.target.checked,
            alert_mail: e.target.checked
        })
    }




    render(){
        const {dateDebut} = this.state
        const {heureDebut} = this.state
        const {heureFin} = this.state
        const {errors} = this.state
        const {commentaire} = this.state
        const {confirme} = this.props
        const {alert_mail} = this.state
        return(
            <>
            <Modal.Header closeButton>
                <Modal.Title> Modifier un rendez-vous</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                {errors.map(error => (
                    <div className="alert alert-danger" role="alert" key={error}>{error}</div>
                ))}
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
                {(!confirme) ? 
                <Form.Group controlId="validateID">
                    <Form.Check type="checkbox"  label="Confirmer le rendez-vous" name='confirme' defaultChecked= {confirme} id="confirmId" onClick={this.handleInputClick}/>
                </Form.Group>
                : ""}
                </Form>
    
            </Modal.Body>
            <Modal.Footer>
                <div className='row'>
                  {(!alert_mail) ? "" :  <div className='col text-muted'>Un email sera envoyé au patient</div>}
                  {(this.state.loading && alert_mail) ? (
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
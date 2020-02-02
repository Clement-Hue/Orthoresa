import React, { Component } from 'react';
import {Table,Button,Spinner,Container,Row,Col } from 'react-bootstrap';
import axiosAuth from "../../Axios";
import Select from "react-select";



class listePatientPage extends Component 
{
    constructor(){
        super()
        this.state = {
            liste_patient: [],
            activatedPatient_id : -1,
            loading: false,
        }
    }

    load_patient(){
        axiosAuth.get("/api/ortho/patient_management/")
            .then(response => {
                this.setState({
                    liste_patient: response.data
                })
            })
    }

    activate_patient (patient_id) {
        this.setState({
            activatedPatient_id: patient_id,
            loading:true
        })
        axiosAuth.post(`/api/ortho/patient_management/active_patient/`,{patient_id: patient_id})
            .then(response => {
                let index = this.state.liste_patient.findIndex(patient => patient.id == patient_id)
                let liste_patient = [...this.state.liste_patient]
                liste_patient[index].is_active = true
                this.setState({
                    liste_patient,
                })
            })
            .catch(error => {
                this.setState({
                    loading:false
                })
                alert("Une erreur s'est produite")
                console.log(error)
            })
    }

    supprime_patient = (e) => {
        const patient_id = e.target.value
        if (!confirm(`Êtes-vous sûr de vouloir supprimer ce patient ?`))
            return
        axiosAuth.delete(`/api/ortho/patient_management/${patient_id}/`)
            .then(response => {
                let index = this.state.liste_patient.findIndex(patient => patient.id == patient_id);
                let liste_patient = [...this.state.liste_patient];
                liste_patient.splice(index,1);
                this.setState({
                    liste_patient,
                })
            })
            .catch(error => {
                alert("Une erreur s'est produite")
                console.log(error)
            })

    }

    listPatient_nonActive = () => {
        const {liste_patient} = this.state
        return (
            <Table responsive striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th colSpan="2"> Liste des patients non activé</th>
                    </tr>
                </thead>
                <tbody>
                {liste_patient.map(patient => {
                    if (!patient.is_active) 
                    return <tr key={patient.id}>
                        <td style={{width: "75%"}}>
                            {patient.nom} {patient.prenom}
                        </td>
                        <td>
                            {(this.state.activatedPatient_id == patient.id && this.state.loading)?
                            <Button variant="primary" disabled>
                                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true"  />
                                    Envoie du mail d'activation...
                            </Button>
                            :
                            <Button  onClick={this.activate_patient.bind(this,patient.id)} variant="success">
                                Activer
                            </Button>
                            }
                        </td>
                    </tr>
                })}
                </tbody>
            </Table>
        )
    } 


    listPatient_Active= () => {
        const {liste_patient} = this.state
        const options = [
            {label:"15 min", value:"00:15:00"},
            {label:"30 min", value:"00:30:00"},
            {label:"45 min", value:"00:45:00"},
            {label:"60 min", value:"01:00:00"},
        ]
        return (
            <Table responsive striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th> Liste des patients </th>
                        <th>Durée rendez-vous</th>
                    </tr>
                </thead>
                <tbody>
                    {liste_patient.map(patient => {
                        if (patient.is_active) 
                        return <tr key={patient.id}>
                            <td>
                                {patient.nom} {patient.prenom} 
                            </td>
                            <td >
                                <Select
                                    options={options}
                                    defaultValue={options.find(option => option.value == patient.Patient.rdv_duration)}
                                    menuPortalTarget={document.body}
                                />
                            </td>
                            <td>
                                <Button value={patient.id} onClick={this.supprime_patient} variant="danger">
                                   Supprimer 
                                </Button>
                            </td>
                        </tr>
                    })}
                </tbody>
            </Table>
        )
    } 

    componentDidMount(){
        this.load_patient()
    }


    render()
    {
        const {liste_patient} = this.state
        return (
            <>
                <Container>
                    <Row className="justify-content-md-center">
                        <Col md="8">
                            <this.listPatient_nonActive/>
                            <this.listPatient_Active/>
                        </Col>
                    </Row>
                </Container>
            </>
        );
    }
}

export default listePatientPage; 
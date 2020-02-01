import React, { Component } from 'react';
import {Table,Row,Col,Button,ButtonGroup } from 'react-bootstrap';
import axiosAuth from "../../Axios"



class listePatientPage extends Component 
{
    constructor(){
        super()
        this.state = {
            liste_patient: [],
        }
    }

    load_patient(){
        axiosAuth.get("/api/ortho/patient_management/")
            .then(response => {
                console.log(response)
                this.setState({
                    liste_patient: response.data
                })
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
                        <td style={{width: "50%"}}>
                            {patient.nom} {patient.prenom}
                        </td>
                        <td>
                            <Button>
                                Activer
                            </Button>
                        </td>
                    </tr>
                })}
                </tbody>
            </Table>
        )
    } 


    listPatient_Active= () => {
        const {liste_patient} = this.state
        return (
            <Table responsive striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th colSpan="2"> Liste des patients </th>
                    </tr>
                </thead>
                <tbody>
                    {liste_patient.map(patient => {
                        if (patient.is_active) 
                        return <tr key={patient.id}>
                            <td style={{width: "50%"}}>
                                {patient.nom} {patient.prenom}
                            </td>
                            <td>
                                <Button>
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
                <this.listPatient_nonActive/>
                <this.listPatient_Active/>
            </>
        );
    }
}

export default listePatientPage; 
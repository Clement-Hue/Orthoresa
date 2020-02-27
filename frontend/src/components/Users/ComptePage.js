import React, { Component } from 'react';
import {Container,Table, Row, Col, Nav, Tab,Form} from "react-bootstrap";
import axiosAuth from "../Axios";


class ComptePage extends Component{
    constructor(){
        super()
        this.state = {
            user:{}
        }
    }

    load_userDetail () {
        axiosAuth.get('/auth/user/')
            .then(response => {
                let user = response.data
                this.setState({
                    user,
                })
            })
            .catch(error => {
                console.log(error)
            })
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
        this.load_userDetail()
    }

    render(){
        const {user} = this.state
        return(
            <Container>
                <Tab.Container id="left-tabs-example" defaultActiveKey="info_perso">
                    <Row className="mt-3 " >
                        <Col md="2">
                        <Nav justify variant="pills"  className="flex-column">
                            <Nav.Link className="border-top" eventKey="info_perso">Informations personnelles</Nav.Link>
                            <Nav.Link className="border-bottom" eventKey="password-change">Changer de mot de passe</Nav.Link>
                        </Nav>
                        </Col>
                        <Col md="8">
                            <Tab.Content>
                                <Tab.Pane eventKey="info_perso">
                                    <Table responsive striped bordered hover>
                                        <thead>
                                            <tr className="bg-light-gray">
                                                <th colSpan="2">
                                                    Informations personnelles
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Nom</td>
                                                <td>{user.nom}</td>
                                            </tr>
                                            <tr>
                                                <td>Prénom</td>
                                                <td>{user.prenom}</td>
                                            </tr>
                                            <tr>
                                                <td>Email</td>
                                                <td>{user.email}</td>
                                            </tr>
                                            <tr>
                                                <td>Numéro de téléphone</td>
                                                <td>{user.numero_tel}</td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                </Tab.Pane >

                                <Tab.Pane eventKey="password-change">
                                <Form>
                                    <h1>Changement de mot de passe</h1>
                                    <Form.Group controlId="old-passwordID">
                                        <Form.Label>Ancien mot de passe</Form.Label>
                                        <Form.Control type="password" name='old_password' placeholder="Entrez votre ancien mot de passe" onChange={this.handleInputChange}/>
                                    </Form.Group>
                                    <Form.Group controlId="new-passwordID">
                                        <Form.Label>Nouveau mot de passe</Form.Label>
                                        <Form.Control type="password" name='new_password' placeholder="Entrez votre ancien mot de passe" onChange={this.handleInputChange}/>
                                    </Form.Group>
                                    <Form.Group controlId="confirm-passwordID">
                                        <Form.Label>Confirmez le mot de passe</Form.Label>
                                        <Form.Control type="password" name='confirm_password' placeholder="Entrez votre ancien mot de passe" onChange={this.handleInputChange}/>
                                    </Form.Group>
                                </Form>
                                </Tab.Pane>

                            </Tab.Content>
                        </Col>
                    </Row>
                </Tab.Container>
            </Container>
        )
    }
} 

export default ComptePage;
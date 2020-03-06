import React, { Component } from 'react';
import {Container,Table, Row, Col, Nav, Tab,Form,Button,Alert, ListGroup} from "react-bootstrap";
import { GoPencil,GoCheck, GoX} from "react-icons/go";
import axiosAuth from "../Axios";


class ComptePage extends Component{
    constructor(){
        super()
        this.state = {
            user:{},
            fields: {nom:false,prenom:false,email:false,numero_tel:false},
            errors: [],
            success_message: false,
            nom:"",prenom:"",email:"",numero_tel:"",
            old_password:"", new_password:"", confirm_password:""
        }
    }

    /**
     * Charge du serveur les informations personnelles de l'utilisateur
     */
    load_userDetail () {
        axiosAuth.get('/auth/user/')
            .then(response => {
                let user = response.data
                this.setState({
                    user,
                    nom: user.nom, prenom: user.prenom,
                    email: user.email, numero_tel: user.numero_tel
                })
            })
            .catch(error => {
                console.log(error)
            })
    }

    /**
     * Envoie au serveur le nouveau et ancine mot de passe afin de le changer 
     * @param {object} data 
     */
    change_password(data){
        axiosAuth.put("/auth/user/change_password/",data)
            .then(response => {
                this.setState({
                    success_message:true,
                    errors:[],
                    old_password:"",new_password:"",confirm_password:""
                })
                setTimeout(() => {
                    this.setState({success_message:false})
                },3000)
            })
            .catch(error => {
                const errors= []
                if (error.response.data.new_password !== undefined){
                    errors.push(error.response.data.new_password[0]) // Renvoie le message d'erreur du serveur
                }
                else{
                    errors.push("Une erreur inconnue est survenue")
                }
                this.setState({
                    errors
                })
                setTimeout(() => {
                    this.setState({errors:[]})
                },3000)
                console.log(error.response)
            })
    }

    /**
     * Vérfie que l'ancien mot de passe est bon, si oui, change le mot
     * de passe de l'utilisateur
     */
    handleChangePassword = () => {
       let errors = [] 
       if (this.state.new_password !== this.state.confirm_password)
            errors.push("Les mots de passe ne correspondent pas")
        if (errors.length > 0){
            this.setState({
                errors
            })
            return
        }
        const data = {
            old_password: this.state.old_password,
            new_password: this.state.new_password
        }
        this.change_password(data)
    }

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone 
     * @param {str} field: nom du champ ("nom","prenom","email","numero_tel") 
     */
    handleEditValidate(field) {
        let user = {...this.state.user}
        let fields = {...this.state.fields}
        fields[field] = false 
        user[field] = this.state[field]
        axiosAuth.put("/auth/user/update/",user)
            .then(response => {
                this.setState({
                    success_message:true,
                    fields,
                    errors: [],
                    user
                })
                setTimeout(() => {
                    this.setState({success_message:false})
                },3000)
            })
            .catch(error => {
                let errors = []
                if (errors.length === 0)
                    errors.push("Une erreur est survenue")
                this.setState({
                    fields,
                    errors
                })
                setTimeout(() => {
                    this.setState({errors:[]})
                },3000)
            })
    }

    /**
     * Ferme l'input d'edition 
     * @param {str} field 
     */
    handleEditAnnulate (field) {
        let fields = {...this.state.fields}
        fields[field] = false 
        this.setState({
            fields,
        })
    }

    /**
     * Permet à l'utilisateur d'éditer son nom, prénoom, email et numéro de tel quand il
     * clique sur le pencil
     */
    handleEdit  (field) {
        let fields = {...this.state.fields}
        fields[field] = true
        this.setState({
            fields,
        })
    }

    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */
    handleInputUserChange = (e) =>{
        e.preventDefault()
        this.setState({
            [e.target.name] : e.target.value
        })
    }

    componentDidUpdate(prevProps, prevState){
        if (prevState.success_message === true){
            this.setState({
                success_message:false
            })
        }
    }

    componentDidMount(){
        this.load_userDetail()
    }

    render(){
        const {user} = this.state
        const {fields} = this.state
        const {errors} = this.state
        return(
            <Container>
                <Tab.Container id="left-tabs-example" defaultActiveKey="param_compte">
                    <Row className="mt-3 " >
                        <Col md="2">
                            <Nav justify variant="pills"  className="flex-column">
                                <Nav.Link  eventKey="param_compte"> Paramètre du compte</Nav.Link>
                                <Nav.Link  eventKey="password_change">Changer de mot de passe</Nav.Link>
                            </Nav>
                        </Col>
                        <Col md="8">
                            {errors.map(error => (
                                <Alert variant="danger" key={error}>{error}</Alert>
                            ))}
                            {this.state.success_message? 
                                <Alert variant="success"  >Modification prit en compte</Alert>
                            :""}
                            <Tab.Content>
                                <Tab.Pane eventKey="param_compte">

                                    <Table responsive striped bordered hover>
                                        <colgroup>
                                            <col width="30%"/>
                                            <col width="60%"/>
                                            <col width="10%"/>
                                        </colgroup>
                                        <thead>
                                            <tr className="bg-light-gray">
                                                <th colSpan="2"> Informations personnelles </th>
                                                <th colSpan="1"> Modifier </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Nom</td>
                                                <td> {fields.nom ? <> <input name="nom" type="text" defaultValue={user.nom} onChange={this.handleInputUserChange} />
                                                <GoCheck className="cursor-pointer" onClick={this.handleEditValidate.bind(this,"nom")}/>
                                                <GoX className="cursor-pointer" onClick={this.handleEditAnnulate.bind(this,"nom")}/> </>
                                                : user.nom }</td>
                                                <td><GoPencil className="cursor-pointer" onClick={this.handleEdit.bind(this,"nom")}/></td>
                                            </tr>
                                            <tr>
                                                <td>Prénom</td>
                                                <td> {fields.prenom ? <> <input name="prenom" type="text" defaultValue={user.prenom} onChange={this.handleInputUserChange} />
                                                <GoCheck className="cursor-pointer" onClick={this.handleEditValidate.bind(this,"prenom")}/> 
                                                <GoX className="cursor-pointer" onClick={this.handleEditAnnulate.bind(this,"prenom")}/> </>
                                                : user.prenom }</td>
                                                <td><GoPencil className="cursor-pointer" onClick={this.handleEdit.bind(this,"prenom")}/></td>
                                            </tr>
                                            <tr>
                                                <td>Email</td>
                                                <td> {fields.email ? <> <input name="email" type="text" defaultValue={user.email} onChange={this.handleInputUserChange} />
                                                <GoCheck className="cursor-pointer" onClick={this.handleEditValidate.bind(this,"email")}/> 
                                                <GoX className="cursor-pointer" onClick={this.handleEditAnnulate.bind(this,"email")}/> </>
                                                : user.email }</td>
                                                <td><GoPencil className="cursor-pointer" onClick={this.handleEdit.bind(this,"email")}/></td>
                                            </tr>
                                            <tr>
                                                <td>Numéro de téléphone</td>
                                                <td> {fields.numero_tel ? <> <input name="numero_tel" type="text" defaultValue={user.numero_tel} onChange={this.handleInputUserChange} />
                                                <GoCheck className="cursor-pointer" onClick={this.handleEditValidate.bind(this,"numero_tel")}/> 
                                                <GoX className="cursor-pointer" onClick={this.handleEditAnnulate.bind(this,"numero_tel")}/> </>
                                                : user.numero_tel }</td>
                                                <td><GoPencil className="cursor-pointer" onClick={this.handleEdit.bind(this,"numero_tel")}/></td>
                                            </tr>
                                        </tbody>
                                    </Table>

                                </Tab.Pane >

                                <Tab.Pane eventKey="password_change">
                                <Form>
                                    <Form.Group controlId="old-passwordID">
                                        <Form.Label> Mot de passe actuel</Form.Label>
                                        <Form.Control type="password" value={this.state.old_password} name='old_password' placeholder="Entrez votre ancien mot de passe" onChange={this.handleInputUserChange}/>
                                    </Form.Group>
                                    <Form.Group controlId="new-passwordID">
                                        <Form.Label>Nouveau mot de passe</Form.Label>
                                        <Form.Control type="password" value={this.state.new_password} name='new_password' placeholder="Entrez votre nouveau mot de passe" onChange={this.handleInputUserChange}/>
                                    </Form.Group>
                                    <Form.Group controlId="confirm-passwordID">
                                        <Form.Label>Confirmez le mot de passe</Form.Label>
                                        <Form.Control type="password" value={this.state.confirm_password} name='confirm_password' placeholder="Confirmez votre nouveau mot de passe" onChange={this.handleInputUserChange}/>
                                    </Form.Group>
                                    <Button variant="primary" onClick={this.handleChangePassword}>
                                        Enregistrer 
                                    </Button>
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
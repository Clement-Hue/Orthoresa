import React, {Component} from 'react';
import {Button, Col, Container, Form, Row} from 'react-bootstrap';
import axios from 'axios'


class ResetPasswordPage extends Component {
    constructor() {
        super();
        this.state = {
            errors: [],
            errorIndicator: {},
            resetPassword_reussi: false,
            new_password: "",
            password_confirm: ""
        }
    }

    /**
     * Envoie au serveur le nouveau mot de passe. Emet un message en cas d'erreur renvoyé
     * par le serveur
     * @param {object} data
     */
    sendNewPassword(data) {
        axios.post("/auth/reset_password/", data)
            .then(response => {
                this.setState({
                    resetPassword_reussi: true
                })
            })
            .catch(error => {
                let errorIndicator = {};
                let errors = [];
                const list_errors = error.response.data.errors;
                list_errors !== undefined && list_errors.forEach(error => {
                    errors.push(error.message);
                    errorIndicator[error.field] = true
                });
                this.setState({
                    errorIndicator,
                    errors,
                });
            })
    }

    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si les mots de passe
     * coincide, si tous les champs ont été remplis et prépare les data a envoyé
     * au serveur
     */
    handleNewPassword = (e) => {
        e.preventDefault();
        let errors = [];
        if (this.state.new_password !== this.state.password_confirm) {
            errors.push("Les mots de passe ne correspondent pas")
        } else if (this.state.new_password === "" || this.state.password_confirm === "") {
            errors.push("Veuillez remplir tous champs")
        }
        if (errors.length > 0) {
            this.setState({
                errors,
            });
            return
        }
        let data = {
            password: this.state.new_password,
            uid: this.props.match.params.uid,
            token: this.props.match.params.token
        };
        this.sendNewPassword(data)
    };

    /**
     * Met à jour les states du formulaire en cas d'événemnt onChange
     * @param  {} e
     */
    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value
        })
    };

    /**
     * Message affiché si le changement de mot de passe s'est bien passé
     */
    successMessage = () => (
        <Container>
            <Row className="justify-content-md-center">
                <Col md="auto">
                    Votre mot de passe a bien été changé, vous pouvez à présent vous connecter
                </Col>
            </Row>
        </Container>
    );


    render() {
        const {errors, errorIndicator} = this.state;
        if (this.state.resetPassword_reussi)
            return (<this.successMessage/>);
        return (
            <Container>
                <Row className="justify-content-md-center">
                    <Col md="4">
                        <div className="mb-3"><b> Changement de mot de passe </b></div>
                        <Form>
                            {errors.map(error => (
                                <div className="alert alert-danger" role="alert" key={error}>{error}</div>
                            ))}
                            <Form.Group controlId="passwordID">
                                <Form.Label>Saisissez votre nouveau Mot de passe</Form.Label>
                                <Form.Control className={errors.length ? 'is-invalid' : ""} type="password"
                                              name='new_password' placeholder="Entrez votre mot de passe"
                                              onChange={this.handleInputChange}/>
                            </Form.Group>
                            <Form.Group controlId="password-bisID">
                                <Form.Label>Confirmez votre nouveau Mot de passe</Form.Label>
                                <Form.Control className={errors.length ? 'is-invalid' : ""} type="password"
                                              name='password_confirm' placeholder="Confirmez votre mot de passe"
                                              onChange={this.handleInputChange}/>
                            </Form.Group>
                        </Form>
                        <Button variant="primary" onClick={this.handleNewPassword}>
                            Enregistrer
                        </Button>
                    </Col>
                </Row>
            </Container>
        )
    }
}

export default ResetPasswordPage;
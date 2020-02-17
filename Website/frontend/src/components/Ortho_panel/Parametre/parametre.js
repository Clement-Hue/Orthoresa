import React, { Component } from 'react';
import {Container,Col,Row,Button,Form } from 'react-bootstrap';
import axiosAuth from "../../Axios"

class ParametrePage extends Component 
{
    constructor(){
        super()
        this.state = {
            jourOuvert: {
                lundi: false,mardi: false, mercredi: false, jeudi: false, vendredi: false, samedi: false
            }
        }
    }

    load_orthoParametre(){
        axiosAuth.get("/ortho/parametre/")
            .then(response => {
                const {data} = response
                this.setState({
                    jourOuvert: {lundi: data.lundi, mardi: data.mardi, mercredi: data.mercredi,
                    jeudi: data.jeudi, vendredi: data.vendredi, samedi: data.samedi}
                })
            })
            .catch(error => {
                console.log(error.response)
            })
    }

    update_parametre(){
        axiosAuth.put("/ortho/parametre/update/")
            .then(response => {
                console.log(response)
            })
            .catch(error => {
                console.log(error.response)
            })
    }


    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */
    handleInputCheckbox = (e) =>{
        this.setState({
            jourOuvert: {...this.state.jourOuvert,[e.target.name]: e.target.checked}
        })
    }

    componentDidMount(){
        this.load_orthoParametre()
    }
    
    render()
    {
        const {jourOuvert} = this.state
        return (
            <Form>
            <Form.Group controlId="lundiBox">
                <Form.Check type="checkbox" name="lundi" label="Lundi" checked={jourOuvert.lundi} onChange={this.handleInputCheckbox} />
            </Form.Group>
            <Form.Group controlId="mardiBox">
                <Form.Check type="checkbox" name="mardi" label="Mardi" checked={jourOuvert.mardi} onChange={this.handleInputCheckbox} />
            </Form.Group>
            <Form.Group controlId="mercrediBox">
                <Form.Check type="checkbox" name="mercredi" label="Mercredi" checked={jourOuvert.mercredi} onChange={this.handleInputCheckbox} />
            </Form.Group>
            <Form.Group controlId="jeudiBox">
                <Form.Check type="checkbox" name="jeudi" label="Jeudi" checked={jourOuvert.jeudi} onChange={this.handleInputCheckbox} />
            </Form.Group>
            <Form.Group controlId="vendrediBox">
                <Form.Check type="checkbox" name="vendredi" label="Vendredi" checked={jourOuvert.vendredi} onChange={this.handleInputCheckbox} />
            </Form.Group>
            <Form.Group controlId="samediBox">
                <Form.Check type="checkbox" name="samedi" label="Samedi" checked={jourOuvert.samedi} onChange={this.handleInputCheckbox} />
            </Form.Group>
        </Form>
        );
    }
}

export default ParametrePage
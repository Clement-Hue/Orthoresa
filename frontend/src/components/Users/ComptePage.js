import React, { Component } from 'react';
import {Container, Row, Col} from "react-bootstrap";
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

    componentDidMount(){
        this.load_userDetail()
    }

    render(){
        const {user} = this.state
        return(
            <Container>
                <Row className="mt-3 justify-content-md-center">
                        <Col className="border-bottom-ridge py-3 border-left-gray bg-dark-gray" lg="2">
                            Nom
                        </Col>
                        <Col className="border-bottom-ridge py-3 bg-light-gray" lg="6">
                            {user.nom}
                        </Col>
                </Row>
                <Row className="mt-3 justify-content-md-center">
                        <Col className="border-bottom-ridge py-3 border-left-gray bg-dark-gray" lg="2">
                           Prénom 
                        </Col>
                        <Col className="border-bottom-ridge py-3 bg-light-gray" lg="6">
                            {user.prenom}
                        </Col>
                </Row>
            </Container>
        )
    }
} 

export default ComptePage;
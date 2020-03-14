import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import {connect} from 'react-redux';
import * as actions_auth from "../../store/actions/auth"
import routes from "../../Routes";
import { withStyles } from "@material-ui/core/styles";
import { DialogContent,DialogActions,DialogContentText,
    DialogTitle, FormControl,InputLabel, Input,InputAdornment,
    Button, CircularProgress, Link} from "@material-ui/core"
import Alert from '@material-ui/lab/Alert';
import {AccountCircle,Mail,Lock} from "@material-ui/icons"

const styles = theme => ({
    button: {
        backgroundColor: "#cc7000",
        borderRadius:15,
        "&:disabled": {
            backgroundColor: "#FF8C00"
        },
        "&:hover":{
            backgroundColor: "#ffa333"
        }
    },
    dialogActions:{
        justifyContent:"center"
    }
})


class Connexion extends Component 
{
    constructor()
    {
        super()
        this.state = {
            eamil: '',
            password: '',
            errors : []
        }
    }

    /**
     * Vérifie le formulaire, si tous les champs on été saisie et connecte l'utilisateur
     * @param  {} e
     */
    handleSubmit = (e) => {
        const {email, password} = this.state
        let errors = []
        if (email === "" || password === ""){
            errors.push("Veuillez saisir tous les champs")
            this.setState({errors})
            return
        }
        this.connectUser()
    }

    /**
     * Connecte l'utilisateur
     */
    connectUser() {
        let errors = [] 
        this.props.authLogin(this.state.email,this.state.password)
        .then(response => {
            if (response.data.is_ortho)
                this.props.history.push(routes.Ortho_panel.agenda)
            else
                this.props.history.push(routes.rendezVous)
        })
        .catch(error => {
            const {data} = error.response
            if (data.detail !== undefined)
                errors.push("L'adresse mail ou le mot de passe est incorrect")
            else
                errors.push("Votre compte a été bloqué suite à un trop grand nombre de tentatives. Réessayez dans 15 minutes")
            this.setState({
                errors,
            })
        })
    }

    handleKeyPress = (event) => {
        if (event.key === "Enter"){
            event.preventDefault()
            this.handleSubmit()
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



  render()
  {
    const {errors} = this.state
    const {classes} = this.props
    return (
        <>
            <DialogTitle  id="dialog-title" onClose={this.props.handleClose}> 
               <AccountCircle style={{ fontSize: 40 }} /> Connexion
            </DialogTitle>
            <DialogContent onKeyPress={this.handleKeyPress} dividers>
                {errors.map(error => (
                    <Alert severity="error" key={error}>{error}</Alert>
                ))}
                <form  noValidate>
                <FormControl fullWidth error={errors.length > 0}>
                    <InputLabel htmlFor="email-input">Adresse email</InputLabel>
                    <Input 
                    name="email"
                    placeholder="Entrez votre adresse email" 
                    type="email" 
                    autoFocus
                    id="email-input" 
                    onChange={this.handleInputChange}
                    startAdornment={
                    <InputAdornment position="start">
                        <Mail />
                    </InputAdornment>
                    }
                    />
                </FormControl>

                <FormControl fullWidth error={errors.length >0}>
                    <InputLabel htmlFor="password-input">Mot de passe</InputLabel>
                    <Input 
                    name="password"
                    placeholder="Entrez votre mot de passe" 
                    type="password" 
                    id="password-input" 
                    onChange={this.handleInputChange}
                    startAdornment={
                    <InputAdornment position="start">
                        <Lock />
                    </InputAdornment>
                    }
                    />
                </FormControl>
                    <DialogContentText >
                        Mot de passe oublié ? <Link component="button"  onClick={this.props.showModal.bind(this,"resetPassword")}>cliquez ici</Link>
                    </DialogContentText>
                </form>
            </DialogContent>

            <DialogActions className={classes.dialogActions} >
            { this.props.loading ? (
            <Button variant="contained" disabled  className={classes.button}    >
                <CircularProgress size={24}/>
                    Chargement...
                </Button>
            ):(
                <Button variant="contained"  className={classes.button} onClick={this.handleSubmit}>
                Connexion 
                </Button>
            )}
            </DialogActions>
        </>
    );
  }
}


const mapStateToProps = state => {
    return {
        isAuthenticated : state.authReducer.isAuthenticated, 
        loading: state.authReducer.loading,
        error: state.authReducer.error
    }
  }
  
const mapDispatchToProps = dispatch => {
    return {
        authLogin: (email,password) => dispatch(actions_auth.authLogin(email,password)) 
    }
}


export default withRouter(connect(mapStateToProps,mapDispatchToProps )
(withStyles(styles, { withTheme: true })(Connexion)))

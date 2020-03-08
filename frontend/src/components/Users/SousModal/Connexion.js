import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import {connect} from 'react-redux';
import * as actions from "../../store/actions/auth"
import routes from "../../Routes";
import { withStyles } from "@material-ui/core/styles";
import {TextField,Dialog, DialogContent,DialogActions,DialogContentText,
    DialogTitle, FormControl,InputLabel, Input,FormHelperText,InputAdornment,
    Button, CircularProgress} from "@material-ui/core"
import Alert from '@material-ui/lab/Alert';
import {AccountCircle,Mail,Lock} from "@material-ui/icons"

const styles = theme => ({
    form: {
      display: 'flex',
      flexDirection: 'column',
      margin: 'auto',
    },
    button: {
        backgroundColor: "red",
    },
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
     * Vérifie le formulaire de authLogin et envoie à la Base de donnée pour se connecté
     * @param  {} e
     */
    handleSubmit = (e) => {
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
            <DialogTitle id="dialog-title" onClose={this.props.handleClose}> 
               <AccountCircle style={{ fontSize: 40 }} /> Connexion
            </DialogTitle>
            <DialogContent dividers>
                {errors.map(error => (
                    <Alert severity="error" key={error}>{error}</Alert>
                ))}
                <form className={classes.form} noValidate>
                <FormControl error={errors.length}>
                    <InputLabel htmlFor="email-input">Adresse email</InputLabel>
                    <Input 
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

                <FormControl error={errors.length}>
                    <InputLabel htmlFor="password-input">Mot de passe</InputLabel>
                    <Input 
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
                    <FormHelperText id="password-forgot">
                        Mot de passe oublié ? <Button variant="text" onClick={this.props.showModal.bind(this,"resetPassword")}>cliquez ici</Button>
                    </FormHelperText>
                </FormControl>
                </form>
            </DialogContent>

            <DialogActions>
                <Button variant="text" onClick={ this.props.showModal.bind(this,'inscription')}>
                S'enregistrer 
                </Button>
            { this.props.loading ? (
            <Button variant="contained"  disabled  >
                <CircularProgress size={24}/>
                    Chargement...
                </Button>
            ):(
                <Button variant="contained" color="primary"  onClick={this.handleSubmit}>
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
        isAuthenticated : state.isAuthenticated, 
        loading: state.loading,
        error: state.error
    }
  }
  
const mapDispatchToProps = dispatch => {
    return {
        authLogin: (email,password) => dispatch(actions.authLogin(email,password)) 
    }
}


export default withRouter(connect(mapStateToProps,mapDispatchToProps )
(withStyles(styles, { withTheme: true })(Connexion)))

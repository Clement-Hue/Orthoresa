import React, { Component } from 'react';


class ResetPasswordPage extends Component{


    render(){
        console.log(this.props.match.params)
        return(
            <div>
                Resaisissez un mot de passe
            </div>
        )
    }
} 

export default ResetPasswordPage;
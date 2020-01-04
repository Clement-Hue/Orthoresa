import React, { Component } from 'react';

class Welcome extends Component
{
    constructor()
    {
        super();
        this.state = {
            count:5,
        }
    }

    augmenter_count()
    {
        this.setState({
            count: this.state.count +1,
        });
    }
    diinuer_count()
    {
        this.setState({
            count: this.state.count -1,
        });
    }


    render()
    {
        return(
            <div>
                <h1> Bienvenu { this.props.name }, Inscrivez-vous !</h1>
                <p> Vous êtes { this.state.count } </p>
                <button onClick={() => this.augmenter_count()}> Augmenter le compteur</button>
                <button onClick={() => this.diinuer_count()}> Diminuer le compteur</button>
            </div>
        )
    };
}

export default Welcome;
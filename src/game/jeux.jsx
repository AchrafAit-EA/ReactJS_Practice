import { Component } from "react";
export  class Jeux extends Component{
    constructor(props){
        super(props);
        this.state={
            face : 0,
            essaie : 0
        };
    }
    jouer = ()=> {
        const n = Math.floor(Math.random() * 6)+1 ;
        this.setState({
            face : n ,
            essaie : this.state.essaie + 1
        })
    }
    render(){
        return(
            <>
                <h1>Jeu de Dé </h1>
                {/* <h2>{this.props.valeurCache}</h2> */}
                <h3>Face  : {this.state.face}</h3>
                <h3>Nombre d'essais : {this.state.essaie}</h3>
                {this.state.face === this.props.valeurCache?
                <h3>Bravo vous avez trouvé la face cachée !</h3>:
                <h3>Dommage ! Ce n'est pas la bonne face. Réessayez !</h3>
                }
                <button onClick={this.jouer}>Jouer</button>
            </>
        )
    }
}
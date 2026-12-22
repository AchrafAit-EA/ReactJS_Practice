

// export function TextField({children,inputname,labelname}){
//     const age = 19 ;

//     return(

//         <div>
//             <div><h2>{children}{age >= 18 ? 'adulte':'minor'}</h2></div>
//             <label>{labelname}</label>
//             <input type="text" name={inputname} />
            
//         </div>
//     )
// }


// les class en jsx : 
import { Component } from "react";
export  class TextField extends Component{
    age = 18 ;
    render(){
        return(
        <div>
            <div><h2>Hello {this.props.children}{this.age>= 18 ? 'adulte':'Minor'}</h2></div>
            <label>{this.props.labelname}</label>
            <input name={this.props.inputname} type="text" />
            
        </div>
        )
    }
}

import './style.css'

// export function Fruits({fruits}){
//     return(
//         <>
//             <h2> Fruits : </h2>
//             <ul>
//             {fruits.map((e)=>
//                 <li>{e}</li>
//             )}
//             </ul>
//         </>
//     )
// }
import { Component } from "react";
export class Fruits extends Component{
    render(){
        return(
            <>
                <h2 className='h2'> Fruits : </h2>
                <div className='port'>
                <ul>
                    {this.props.fruits.map((e)=>
                        <li>{e}</li>
                    )}
                </ul>
                </div>
            </>
        )
    }
}
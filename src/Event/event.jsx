import { Component, useState } from "react";

// export function Event(){
//     const handleClick =()=>{
//         alert("BOMM!!!");
//     }
//     return(
//         <>
//             <div>
//                 <input onClick={handleClick}/>:Click
//             </div>
//         </>
//     )
// }

// export class Event extends Component {
//     handleClick = ()=>{
//         console.log(this)
//         alert("BOMM!!!");
//     };
//     render(){
//         return(
//             <div>
//                 <button onClick={this.handleClick}>Button </button>
//             </div>
//         )
//     }
// }

export function Counter({initialvalue,step}){
    const [count,setcount] = useState(initialvalue)
    function crementer(){
        setcount(count + step);
    }
    function decrementer(){
        setcount(count - step);
    }
    function zero(){
        setcount(0);
    }
    // console.log(crementer)
    return(
        <div>
            <p>Il ya des {count} de Second ....</p>
            <button onClick={crementer}>Incrementer</button>
            <button onClick={decrementer}>Decrementer</button>
            <button onClick={zero}>Retour a zero </button>
        </div>
    )
}

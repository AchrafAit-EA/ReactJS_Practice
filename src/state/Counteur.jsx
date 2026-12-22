import { Component, useEffect, useState } from "react"

export default function Counter(){
    const [time,setime] = useState(0)
    function ajouter(){
        setime(time +1 );
    }
    // useEffect(()=>{
    //     setime(2);
    // },[]);

    return(
        <>
            <div> 
                <p>Il ya {time} seconds dans cette Projet.</p>
                <button onClick={ajouter}>+1</button>
            </div>
        </>
    )
}
import { useState } from "react";

export function Rechercher(){
    const[rech,setrech]= useState('');
    function rechercher(){
        
    }
    return(
        <div>
            <h3>Rechercher Par Nom & Prenom :</h3>
            Nom & Prenom : <input type="text" value={rech} onChange={(e)=>setrech(e.target.value)} />
        </div>
    )
}
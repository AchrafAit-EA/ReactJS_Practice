import { useState } from "react";

export function AddPersonels({list,ser,setpersonels}){
    const[nom,setnom]=useState('')
    const[prenom,setprenom]=useState('')
    // const ajouter = (e)=>{e.preventDefault()}} ; 
    function ajouter(e){
        e.preventDEfault();
        const Groupe = {
            id : Math.max(...list.map((e)=>e.id))+1,
            nom : nom ,
            prenom : prenom,
            ServiceId : ser
        }
        setpersonels([...list,Groupe]) ;
    }

    return(
        <div>
            <form onSubmit={ajouter}>
                Nom : <input type="text" value={nom} onChange={(e)=>setnom(e.target.value)}  /> <br /><br />
                Prenom : <input type="text" value={prenom} onChange={(e)=>setprenom(e.target.value)}  /> <br /><br />
                <button type="submit"> Ajouter </button>
            </form>
        </div>
    )
}
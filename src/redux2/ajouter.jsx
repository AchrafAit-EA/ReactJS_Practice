import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ajouterPersonne } from "./listEtudiant";

export function Ajouter(){
    const[nom,setnom] =useState('')
    const[prenom,setprenom] =useState('')
    const[age,setage] =useState('')
    const dispatch = useDispatch();
    const personnnes = useSelector(state=>state.liste_Personnes.liste_Personnes);
    function ajouter(e){
        e.preventDefault() ;
        const Groupe = {
            id : Math.max(...personnnes.map(p=>p.id))+1 ,
            nom : nom,
            prenom : prenom,
            age : age
        }
        dispatch(ajouterPersonne(Groupe)) ;
        setnom('')
        setprenom('')
        setage('')
    }
    return(
        <form action="" onSubmit={ajouter}>
            Nom : <input type="text" value={nom} onChange={(e)=>setnom(e.target.value)} /> <br />
            Prenom : <input type="text" value={prenom} onChange={(e)=>setprenom(e.target.value)} /> <br />
            Age : <input type="number" value={age} onChange={(e)=>setage(e.target.value)}  /> <br />
            <button type="submit">Valider</button>
        </form>
    )
    
}
import { useState } from "react";
import { useDispatch } from "react-redux";
import{modifierPersonne} from './listEtudiant'
export function Modiffier({id}){
    const[nom,setnom]=useState('')
    const[prenom,setprenom]=useState('')
    const[age,setage]=useState('')
    const dispatch = useDispatch();
    function modifier(){
        const Groupe ={
            id : id,
            nom : nom ,
            prenom : prenom ,
            age : Number(age)
        }
        dispatch(modifierPersonne(Groupe)) ;
        setnom('');
        setprenom('');
        setage('');
    }
    return(
        <>
            <div>
                Nom : <input type="text" value={nom} onChange={(e)=>setnom(e.target.value)} /> <br />
                Prenom : <input type="text" value={prenom} onChange={(e)=>setprenom(e.target.value)} /> <br />
                Age : <input type="text" value={age} onChange={(e)=>setage(e.target.value)} /> <br />
                <button onClick={modifier}>Modifier</button>
            </div>
        </>
    )
}
import { useState } from "react";
import { useDispatch ,useSelector } from "react-redux";
import { ajouter_Livres } from "./Slice";
import { useNavigate } from "react-router-dom";

export function Ajouter(){
    const[titre,settitre] = useState('');
    const[auteur,setauteur] = useState('');
    const[prix,setprix] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const Livres = useSelector(e=>e.gestions_Livres.Listes_Livres);
    function ajouter(e){
        e.preventDefault();
        const Groupe ={
            id:Math.max(...Livres.map(e=>e.id))+1 ,
            titre : titre,
            auteur : auteur,
            prix : prix
        }
        dispatch(ajouter_Livres(Groupe));
        navigate("/");
        setauteur('');
        settitre('')
        setprix('');
    }
    return(
        <form onSubmit={ajouter}>
            Titre :<br /> <input type="text" value={titre} onChange={(e)=>settitre(e.target.value)} /> <br /><br />
            Auteur : <br /> <input type="text" value={auteur} onChange={(e)=>setauteur(e.target.value)} /><br /><br />
            Prix :<br /> <input type="Number" value={prix}  onChange={(e)=>setprix(e.target.value)} /><br /><br />
            <button type="Submit">Ajouter</button>
        </form>
    )

}
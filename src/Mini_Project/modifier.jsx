import { useState } from "react"
import { Modifier_livres } from "./Slice"
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
export function Modiffier(){
    const Livres = useSelector(state=>state.gestions_Livres.selection_livre);
    const[titre,settitre] = useState(Livres?.titre || '');
    const[auteur,setauteur] = useState(Livres?.auteur ||'');
    const[prix,setprix] = useState(Livres?.prix ||'');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    if (!Livres){
        return <p>Choisir un Livres : </p>
    }
    return(
        <div>
            Titre : <input type="text" value={titre} onChange={(e)=>settitre(e.target.value)} />
            Auteur : <input type="text" value={auteur} onChange={(e)=>setauteur(e.target.value)} />
            Prix : <input type="Number" value={prix} onChange={(e)=>setprix(e.target.value)} />
            <button onClick={()=>{dispatch(Modifier_livres({
                id:Livres.id,
                titre,
                auteur,
                prix}));
                navigate("/") ;
            }}>
                    Modiffier</button>
        </div>
    )
}